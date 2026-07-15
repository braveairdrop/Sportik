import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const { name, email, subject, message } = await req.json()

  if (!message?.trim()) {
    return NextResponse.json({ error: 'Сообщение не может быть пустым' }, { status: 400 })
  }

  // Сохраняем в Supabase
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { error: dbError } = await supabase.from('feedback').insert({
    name: name?.trim() || null,
    email: email?.trim() || user?.email || null,
    subject: subject || 'Другое',
    message: message.trim(),
    user_id: user?.id || null,
    is_read: false,
  })

  if (dbError) {
    console.error('Feedback DB error:', dbError)
    return NextResponse.json({ error: 'Не удалось сохранить сообщение. Попробуйте позже.' }, { status: 500 })
  }

  // Email отправляем в фоне — не блокируем ответ пользователю
  const gmailUser = process.env.GMAIL_USER
  const gmailPass = process.env.GMAIL_APP_PASSWORD
  const adminEmail = process.env.ADMIN_EMAIL

  if (gmailUser && gmailPass && adminEmail) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: gmailUser, pass: gmailPass },
    })

    // void — не ждём, отправляем параллельно
    void transporter.sendMail({
        from: `"Sportik" <${gmailUser}>`,
        to: adminEmail,
        subject: `[Sportik] ${subject ?? 'Обратная связь'}`,
        replyTo: email || undefined,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#f9f9f9;padding:32px;border-radius:16px">
            <h2 style="margin:0 0 20px;font-size:20px;color:#1a1a1a">📬 Новое сообщение — Sportik</h2>

            <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:24px">
              <tr style="border-bottom:1px solid #eee">
                <td style="padding:10px 0;color:#888;width:100px">Тема</td>
                <td style="padding:10px 0;font-weight:bold">${subject ?? '—'}</td>
              </tr>
              ${name ? `<tr style="border-bottom:1px solid #eee">
                <td style="padding:10px 0;color:#888">Имя</td>
                <td style="padding:10px 0">${name}</td>
              </tr>` : ''}
              ${email ? `<tr>
                <td style="padding:10px 0;color:#888">Email</td>
                <td style="padding:10px 0"><a href="mailto:${email}" style="color:#b8860b">${email}</a></td>
              </tr>` : ''}
            </table>

            <div style="background:#fff;border-radius:12px;padding:20px;font-size:15px;line-height:1.7;color:#333;white-space:pre-wrap;border-left:4px solid #FFD700;margin-bottom:24px">${message}</div>

            <p style="font-size:12px;color:#aaa;text-align:center;margin:0">
              Sportik · форма обратной связи
            </p>
          </div>
        `,
      }).catch((err: unknown) => console.error('Email send failed:', err))
  }

  return NextResponse.json({ ok: true })
}
