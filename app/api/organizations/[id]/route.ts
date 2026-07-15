import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const isAdmin = user.email === process.env.ADMIN_EMAIL

  // Fetch org to verify existence and ownership
  const { data: org } = await supabase
    .from('organizations')
    .select('user_id')
    .eq('id', id)
    .single()

  if (!org) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (!isAdmin && org.user_id !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // If service role key available — use it to bypass RLS (needed when admin deletes others' orgs)
  // Otherwise fall back to user's session (works when user deletes own org via RLS)
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const deleteClient = serviceKey
    ? createServiceClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceKey)
    : supabase

  // Delete services first (FK constraint)
  await deleteClient.from('services').delete().eq('org_id', id)

  const { error } = await deleteClient.from('organizations').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ ok: true })
}
