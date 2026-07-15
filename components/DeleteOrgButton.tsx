'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  orgId: string
  orgName: string
  redirectTo?: string
}

export default function DeleteOrgButton({ orgId, orgName, redirectTo = '/dashboard' }: Props) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/organizations/${orgId}`, { method: 'DELETE' })
      if (!res.ok) {
        const data = await res.json()
        setError(data.error ?? 'Ошибка удаления')
        setLoading(false)
        return
      }
      router.push(redirectTo)
      router.refresh()
    } catch {
      setError('Ошибка сети')
      setLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-xs text-red-400/50 hover:text-red-400 transition-colors px-2 py-1 rounded-lg hover:bg-red-400/8"
      >
        Удалить
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
          onClick={e => { if (e.target === e.currentTarget) setOpen(false) }}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/10 p-6"
            style={{ background: 'rgba(20,18,17,0.98)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(255,60,60,0.12)' }}>
                🗑️
              </div>
              <div>
                <p className="font-bold text-white text-base">Удалить организацию</p>
                <p className="text-xs text-white/35">Это действие нельзя отменить</p>
              </div>
            </div>

            <div className="rounded-xl px-4 py-3 mb-5 border border-white/8" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <p className="text-white/60 text-sm">
                Будет удалена организация <span className="text-white font-semibold">«{orgName}»</span> и все её услуги.
              </p>
            </div>

            {error && (
              <div className="rounded-xl px-4 py-2.5 mb-4 text-sm text-red-400" style={{ background: 'rgba(255,60,60,0.08)' }}>
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => { setOpen(false); setError('') }}
                disabled={loading}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/50 hover:text-white border border-white/10 hover:border-white/20 transition-all"
              >
                Отмена
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{ background: '#dc2626' }}
              >
                {loading ? 'Удаление...' : 'Удалить'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
