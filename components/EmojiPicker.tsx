'use client'

import { useRef, useEffect, useState } from 'react'

const CATEGORIES: Record<string, string[]> = {
  'Смайлы': ['😀','😂','😊','😍','🥰','😎','🤔','😅','😭','😤','🥳','😴','🤩','😇','🙃','😬','🥺','😢','😡','🤯','😱','🤗','😏','🙄','😶','🫠','😮','🤫','😌','🥱'],
  'Жесты': ['👍','👎','👏','🙌','🤝','✌️','🤞','👋','🙏','💪','🤜','👌','✋','🤚','👐','🤲','🫶','🫵','🫱','🫲'],
  'Сердца': ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','💕','💖','💗','💓','💞','💝','💔','❣️','💟','♥️','🫀','❤️‍🔥'],
  'Природа': ['🌟','⭐','✨','🌈','☀️','🌙','❄️','🌸','🌺','🍀','🌿','🦋','🐾','🌊','🔥','💫','🌻','🌹','🍁','⚡'],
  'Прочее': ['🎂','🍕','🎉','🎊','🎈','🎁','🏆','🥇','🎯','📚','💡','🔑','🎵','🚀','🌍','💎','🎮','📱','💻','🎨'],
}

interface EmojiPickerProps {
  onSelect: (emoji: string) => void
  onClose: () => void
}

export default function EmojiPicker({ onSelect, onClose }: EmojiPickerProps) {
  const [activeCategory, setActiveCategory] = useState('Смайлы')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute bottom-full mb-2 left-0 z-50 rounded-2xl border border-white/15 shadow-2xl"
      style={{ background: '#13131f', width: 300 }}
    >
      <div className="flex border-b border-white/8 px-2 pt-2 gap-0.5 overflow-x-auto scrollbar-hide">
        {Object.keys(CATEGORIES).map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className="px-2.5 py-1.5 text-[11px] rounded-t-lg whitespace-nowrap transition-colors font-medium"
            style={{
              color: activeCategory === cat ? '#FFD700' : 'rgba(255,255,255,0.35)',
              borderBottom: activeCategory === cat ? '2px solid #FFD700' : '2px solid transparent',
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="p-2 grid grid-cols-10 gap-0.5 max-h-44 overflow-y-auto">
        {CATEGORIES[activeCategory]?.map(emoji => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className="w-7 h-7 flex items-center justify-center text-base rounded hover:bg-white/10 transition-colors"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  )
}
