'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Props {
  productId: string
}

export default function ProductRatingForm({ productId }: Props) {
  const [userId, setUserId] = useState<string | null>(null)
  const [myRating, setMyRating] = useState<number>(0)
  const [myComment, setMyComment] = useState('')
  const [hovered, setHovered] = useState<number>(0)
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [existing, setExisting] = useState<{ score: number; comment: string | null } | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) return
      setUserId(data.user.id)
      supabase
        .from('product_ratings')
        .select('score, comment')
        .eq('product_id', productId)
        .eq('user_id', data.user.id)
        .maybeSingle()
        .then(({ data: r }) => {
          if (r) {
            setExisting(r)
            setMyRating(r.score)
            setMyComment(r.comment ?? '')
          }
        })
    })
  }, [productId])

  const handleSubmit = async () => {
    if (!userId || !myRating) return
    setLoading(true)
    const supabase = createClient()
    await supabase.from('product_ratings').upsert({
      product_id: productId,
      user_id: userId,
      score: myRating,
      comment: myComment.trim() || null,
    }, { onConflict: 'product_id,user_id' })
    setLoading(false)
    setSaved(true)
    setExisting({ score: myRating, comment: myComment.trim() || null })
    setTimeout(() => setSaved(false), 2500)
  }

  if (!userId) {
    return (
      <p className="text-white/25 text-sm">
        <a href="/auth/login" className="text-yellow-400/70 hover:text-yellow-400 transition-colors">Войдите</a>, чтобы оставить оценку
      </p>
    )
  }

  const display = hovered || myRating

  return (
    <div>
      <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-3">
        {existing ? 'Ваша оценка' : 'Оцените товар'}
      </p>
      <div className="flex gap-2 mb-3">
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            onClick={() => setMyRating(n)}
            onMouseEnter={() => setHovered(n)}
            onMouseLeave={() => setHovered(0)}
            className="text-3xl transition-transform hover:scale-125"
            style={{ color: n <= display ? '#FFD700' : 'rgba(255,255,255,0.12)' }}
          >
            ★
          </button>
        ))}
        {myRating > 0 && (
          <span className="ml-2 self-center text-sm text-white/40">
            {['', 'Плохо', 'Не очень', 'Нормально', 'Хорошо', 'Отлично'][myRating]}
          </span>
        )}
      </div>
      <textarea
        value={myComment}
        onChange={e => setMyComment(e.target.value)}
        placeholder="Комментарий (необязательно)..."
        rows={2}
        style={{
          width: '100%',
          padding: '10px 14px',
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(255,255,255,0.04)',
          color: '#fff',
          fontSize: 13,
          outline: 'none',
          resize: 'vertical',
          boxSizing: 'border-box',
        }}
      />
      <button
        onClick={handleSubmit}
        disabled={!myRating || loading}
        className="mt-3 px-5 py-2 rounded-xl text-sm font-bold text-black transition-all hover:opacity-90 disabled:opacity-30"
        style={{ background: saved ? '#00C896' : '#FFD700' }}
      >
        {loading ? 'Сохраняем...' : saved ? '✓ Сохранено!' : existing ? 'Обновить оценку' : 'Отправить оценку'}
      </button>
    </div>
  )
}
