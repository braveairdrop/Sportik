'use client'

import { useState, useRef, useCallback } from 'react'
import EmojiPicker from './EmojiPicker'

interface RichTextAreaProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  extraClass?: string
}

export default function RichTextArea({ value, onChange, placeholder, rows = 4, extraClass = '' }: RichTextAreaProps) {
  const [showEmoji, setShowEmoji] = useState(false)
  const [showImageDialog, setShowImageDialog] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const insertText = useCallback((text: string) => {
    const textarea = textareaRef.current
    if (!textarea) { onChange(value + text); return }
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const cur = textarea.value
    const next = cur.substring(0, start) + text + cur.substring(end)
    onChange(next)
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + text.length, start + text.length)
    }, 0)
  }, [onChange, value])

  const handleEmojiSelect = (emoji: string) => {
    insertText(emoji)
    setShowEmoji(false)
  }

  const handleImageUrl = () => {
    const url = imageUrl.trim()
    if (!url) return
    insertText(`[img]${url}[/img]\n`)
    setImageUrl('')
    setShowImageDialog(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setUploadError('')
    const formData = new FormData()
    formData.append('file', file)
    try {
      const res = await fetch('/api/forum-upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        insertText(`[img]${data.url}[/img]\n`)
        setShowImageDialog(false)
      } else {
        setUploadError(data.error || 'Ошибка загрузки')
      }
    } catch {
      setUploadError('Ошибка соединения')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const fieldClass = `w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/25 transition-colors resize-none ${extraClass}`

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 mb-1.5">
        {/* Emoji */}
        <div className="relative">
          <button
            type="button"
            onClick={() => { setShowEmoji(v => !v); setShowImageDialog(false) }}
            title="Эмодзи"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-base hover:bg-white/8 transition-colors"
          >
            😊
          </button>
          {showEmoji && (
            <EmojiPicker onSelect={handleEmojiSelect} onClose={() => setShowEmoji(false)} />
          )}
        </div>

        {/* Image */}
        <div className="relative">
          <button
            type="button"
            onClick={() => { setShowImageDialog(v => !v); setShowEmoji(false) }}
            title="Вставить изображение"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-base hover:bg-white/8 transition-colors"
          >
            🖼️
          </button>

          {showImageDialog && (
            <div
              className="absolute bottom-full mb-2 left-0 z-50 rounded-xl border border-white/15 p-3 shadow-2xl"
              style={{ background: '#13131f', width: 300 }}
            >
              <p className="text-xs text-white/40 font-semibold mb-2">Вставить изображение</p>

              <div className="flex gap-2 mb-2">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-3 py-2 rounded-lg text-xs border border-white/10 bg-white/5 text-white placeholder-white/25 focus:outline-none focus:border-white/25"
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleImageUrl() } }}
                />
                <button
                  type="button"
                  onClick={handleImageUrl}
                  disabled={!imageUrl.trim()}
                  className="px-3 py-2 rounded-lg text-xs font-bold text-black disabled:opacity-40"
                  style={{ background: '#FFD700' }}
                >
                  ОК
                </button>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="w-full py-2 rounded-lg text-xs border border-dashed border-white/15 text-white/40 hover:text-white/60 hover:border-white/25 transition-colors disabled:opacity-40 flex items-center justify-center gap-1.5"
              >
                {uploading ? '⏳ Загрузка...' : '📎 Загрузить с устройства'}
              </button>

              {uploadError && <p className="text-red-400/70 text-[11px] mt-1.5">{uploadError}</p>}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          )}
        </div>
      </div>

      <textarea
        ref={textareaRef}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className={fieldClass}
      />
    </div>
  )
}
