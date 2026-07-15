'use client'

import { useState, useEffect, useRef } from 'react'

const figures = [
  { height: 40, head: 14, color: '#FF6B35' },
  { height: 60, head: 18, color: '#E040FB' },
  { height: 82, head: 22, color: '#00B4D8' },
  { height: 108, head: 26, color: '#A78BFA' },
]

const stars = [
  { x:  5, y:  3, s: 1.5, d: '0s',    t: '4.1s' },
  { x: 12, y:  8, s: 2,   d: '1.3s',  t: '3.5s' },
  { x: 20, y:  2, s: 1,   d: '0.6s',  t: '5.2s' },
  { x: 27, y:  9, s: 2.5, d: '2.1s',  t: '3.0s' },
  { x: 35, y:  4, s: 1,   d: '0.9s',  t: '4.8s' },
  { x: 42, y: 11, s: 1.5, d: '1.7s',  t: '3.8s' },
  { x: 50, y:  6, s: 2,   d: '3.0s',  t: '2.9s' },
  { x: 57, y:  2, s: 1,   d: '0.4s',  t: '5.5s' },
  { x: 64, y:  8, s: 1.5, d: '1.9s',  t: '4.2s' },
  { x: 71, y:  4, s: 2,   d: '0.7s',  t: '3.6s' },
  { x: 78, y: 10, s: 1,   d: '2.5s',  t: '4.9s' },
  { x: 85, y:  3, s: 2.5, d: '1.1s',  t: '3.3s' },
  { x: 91, y:  8, s: 1.5, d: '0.3s',  t: '5.0s' },
  { x: 96, y:  5, s: 1,   d: '2.8s',  t: '2.7s' },
  { x:  3, y: 18, s: 2,   d: '1.5s',  t: '4.4s' },
  { x: 10, y: 22, s: 1,   d: '0.8s',  t: '3.9s' },
  { x: 17, y: 16, s: 1.5, d: '2.3s',  t: '5.1s' },
  { x: 24, y: 25, s: 2,   d: '0.5s',  t: '3.2s' },
  { x: 31, y: 19, s: 1,   d: '1.8s',  t: '4.6s' },
  { x: 38, y: 28, s: 2.5, d: '3.2s',  t: '2.8s' },
  { x: 46, y: 21, s: 1.5, d: '0.2s',  t: '5.3s' },
  { x: 53, y: 17, s: 1,   d: '2.0s',  t: '3.7s' },
  { x: 60, y: 24, s: 2,   d: '1.4s',  t: '4.0s' },
  { x: 67, y: 19, s: 1,   d: '0.6s',  t: '5.6s' },
  { x: 74, y: 26, s: 1.5, d: '2.7s',  t: '3.4s' },
  { x: 81, y: 20, s: 2,   d: '1.0s',  t: '4.7s' },
  { x: 88, y: 16, s: 1,   d: '3.5s',  t: '2.6s' },
  { x: 94, y: 23, s: 1.5, d: '0.9s',  t: '5.8s' },
  { x:  7, y: 35, s: 1,   d: '1.6s',  t: '3.1s' },
  { x: 14, y: 40, s: 2,   d: '0.3s',  t: '4.5s' },
  { x: 22, y: 33, s: 1.5, d: '2.4s',  t: '3.8s' },
  { x: 29, y: 42, s: 1,   d: '1.2s',  t: '5.0s' },
  { x: 36, y: 37, s: 2.5, d: '0.7s',  t: '2.9s' },
  { x: 44, y: 44, s: 1,   d: '3.1s',  t: '4.3s' },
  { x: 51, y: 38, s: 1.5, d: '1.9s',  t: '3.6s' },
  { x: 59, y: 45, s: 2,   d: '0.4s',  t: '5.2s' },
  { x: 66, y: 36, s: 1,   d: '2.2s',  t: '3.0s' },
  { x: 73, y: 41, s: 1.5, d: '1.0s',  t: '4.8s' },
  { x: 80, y: 34, s: 2,   d: '0.5s',  t: '3.5s' },
  { x: 87, y: 43, s: 1,   d: '2.9s',  t: '5.4s' },
  { x: 93, y: 38, s: 1.5, d: '1.7s',  t: '2.8s' },
  { x:  4, y: 52, s: 2,   d: '0.8s',  t: '4.1s' },
  { x: 11, y: 58, s: 1,   d: '2.6s',  t: '3.9s' },
  { x: 19, y: 50, s: 1.5, d: '0.1s',  t: '5.7s' },
  { x: 26, y: 60, s: 2.5, d: '1.4s',  t: '3.2s' },
  { x: 34, y: 55, s: 1,   d: '3.3s',  t: '4.5s' },
  { x: 41, y: 62, s: 1.5, d: '0.6s',  t: '3.7s' },
  { x: 48, y: 53, s: 2,   d: '2.1s',  t: '5.1s' },
  { x: 56, y: 61, s: 1,   d: '1.3s',  t: '2.9s' },
  { x: 63, y: 56, s: 1.5, d: '0.9s',  t: '4.6s' },
  { x: 70, y: 65, s: 2,   d: '2.8s',  t: '3.3s' },
  { x: 77, y: 58, s: 1,   d: '0.2s',  t: '5.9s' },
  { x: 84, y: 63, s: 1.5, d: '1.6s',  t: '3.8s' },
  { x: 90, y: 55, s: 2,   d: '3.0s',  t: '2.7s' },
  { x:  9, y: 72, s: 1.5, d: '1.1s',  t: '4.3s' },
  { x: 16, y: 70, s: 1,   d: '0.5s',  t: '5.0s' },
  { x: 23, y: 75, s: 2,   d: '2.3s',  t: '3.5s' },
  { x: 32, y: 68, s: 1.5, d: '1.8s',  t: '4.8s' },
  { x: 40, y: 73, s: 1,   d: '0.3s',  t: '3.1s' },
  { x: 52, y: 76, s: 2,   d: '2.6s',  t: '5.3s' },
  { x: 62, y: 70, s: 1.5, d: '1.0s',  t: '4.0s' },
  { x: 72, y: 74, s: 1,   d: '3.4s',  t: '2.8s' },
  { x: 83, y: 69, s: 2,   d: '0.7s',  t: '4.9s' },
  { x: 92, y: 75, s: 1.5, d: '1.9s',  t: '3.6s' },
  { x: 97, y: 68, s: 1,   d: '2.4s',  t: '5.5s' },
]

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2

const CX = 55, CY = 18, RX = 55, RY = 42
const FROM = (212 * Math.PI) / 180
const TO   = (90  * Math.PI) / 180
const ARC_DURATION = 6000

export default function SplashScreen() {
  const [visible, setVisible]     = useState<number[]>([])
  const [sunPos, setSunPos]       = useState({ left: CX + RX * Math.cos(FROM), bottom: CY + RY * Math.sin(FROM) })
  const [showRays, setShowRays]   = useState(false)
  const [glowOn, setGlowOn]       = useState(false)
  const [showLogo, setShowLogo]   = useState(false)
  const [clickable, setClickable] = useState(false)
  const [fading, setFading]       = useState(false)
  const [done, setDone]           = useState(false)
  const rafRef   = useRef<number>(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {

    const audio = new Audio('/sounds/splash.mp3')
    audio.volume = 0.35
    audioRef.current = audio

    const startFade = () => {
      setTimeout(() => {
        const fade = setInterval(() => {
          if (!audioRef.current) { clearInterval(fade); return }
          if (audioRef.current.volume > 0.04) {
            audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.04)
          } else {
            audioRef.current.pause()
            clearInterval(fade)
          }
        }, 40)
      }, 7000)
    }
    // Затухание считается с момента реального старта
    audio.addEventListener('play', startFade, { once: true })

    const tryPlay = () => audio.play().catch(() => {})
    tryPlay()
    document.addEventListener('click', tryPlay, { once: true })
    document.addEventListener('touchstart', tryPlay, { once: true })

    const timers: ReturnType<typeof setTimeout>[] = []

    // Солнце — дуга
    timers.push(setTimeout(() => {
      setShowRays(true)
      setGlowOn(true)
      let t0 = 0
      const animate = (ts: number) => {
        if (!t0) t0 = ts
        const raw = Math.min((ts - t0) / ARC_DURATION, 1)
        const t   = easeInOutSine(raw)
        const angle = FROM + (TO - FROM) * t
        setSunPos({ left: CX + RX * Math.cos(angle), bottom: CY + RY * Math.sin(angle) })
        if (raw < 1) {
          rafRef.current = requestAnimationFrame(animate)
        } else {
          setTimeout(() => setClickable(true), 400)
        }
      }
      rafRef.current = requestAnimationFrame(animate)
    }, 400))

    // Фигурки — появляются одна за другой
    figures.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setVisible(prev => [...prev, i])
      }, 700 + i * 1100))
    })

    // Логотип
    timers.push(setTimeout(() => setShowLogo(true), 700 + figures.length * 1100 + 600))

    return () => {
      timers.forEach(clearTimeout)
      cancelAnimationFrame(rafRef.current)
      audioRef.current?.pause()
    }
  }, [])

  useEffect(() => {
    if (!clickable) return
    const timer = setTimeout(() => {
      const audio = audioRef.current
      if (audio) {
        const fade = setInterval(() => {
          if (audio.volume > 0.05) audio.volume = Math.max(0, audio.volume - 0.05)
          else { audio.pause(); clearInterval(fade) }
        }, 40)
      }
      setFading(true)
      setTimeout(() => setDone(true), 700)
    }, 3500)
    return () => clearTimeout(timer)
  }, [clickable])

  const enter = () => {
    if (!clickable) return
    const audio = audioRef.current
    if (audio) {
      const fade = setInterval(() => {
        if (audio.volume > 0.05) audio.volume = Math.max(0, audio.volume - 0.05)
        else { audio.pause(); clearInterval(fade) }
      }, 40)
    }
    setFading(true)
    setTimeout(() => setDone(true), 700)
  }

  if (done) return null

  const { left: sunLeft, bottom: sunBottom } = sunPos

  return (
    <div
      className="fixed inset-0 z-[999] overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #000000 0%, #000510 30%, #001535 65%, #002B6B 100%)',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.7s ease',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {/* Звёзды */}
      {stars.map((st, i) => (
        <div key={i} className="absolute rounded-full bg-white" style={{
          left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s,
          animation: `twinkle ${st.t} ease-in-out ${st.d} infinite`, opacity: 0,
        }} />
      ))}

      {/* Атмосферное свечение вокруг солнца */}
      <div className="absolute pointer-events-none" style={{
        left: `${sunLeft}%`, bottom: `${sunBottom}%`,
        transform: 'translate(-50%, 50%)',
        width: 700, height: 700,
        background: 'radial-gradient(circle, rgba(255,185,30,0.09) 0%, rgba(255,110,0,0.04) 40%, transparent 68%)',
        opacity: glowOn ? 1 : 0,
        transition: 'opacity 1.5s ease',
      }} />

      {/* Рассветная полоса на горизонте */}
      <div className="absolute left-0 right-0 pointer-events-none" style={{
        bottom: '28%', height: 160,
        background: 'linear-gradient(to top, rgba(255,130,20,0.10), transparent)',
        opacity: glowOn ? 1 : 0,
        transition: 'opacity 3s ease',
      }} />

      {/* ── Солнце ── */}
      <div
        className="absolute"
        style={{
          left: `${sunLeft}%`, bottom: `${sunBottom}%`,
          transform: 'translate(-50%, 50%)',
          cursor: clickable ? 'pointer' : 'default',
          pointerEvents: clickable ? 'all' : 'none',
        }}
        onClick={enter}
      >
        {/* SVG Звезда */}
        <svg
          viewBox="-160 -160 320 320"
          width={270}
          height={270}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            overflow: 'visible',
            animation: 'starSpin 30s linear infinite',
          }}
        >
          <defs>
            <radialGradient id="starCenter" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="25%"  stopColor="#FFFDE8" stopOpacity="1" />
              <stop offset="60%"  stopColor="#FFE870" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#FFB800" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#FFFBE0" stopOpacity="0.55" />
              <stop offset="50%"  stopColor="#FFD040" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FF8800" stopOpacity="0"    />
            </radialGradient>
            <filter id="bloom" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="10" result="b1" />
              <feGaussianBlur stdDeviation="4"  result="b2" in="SourceGraphic" />
              <feMerge>
                <feMergeNode in="b1" />
                <feMergeNode in="b1" />
                <feMergeNode in="b2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {/* Дальнее свечение */}
          <circle r="155" fill="url(#starGlow)" />

          {/* Среднее свечение */}
          <circle r="70" fill="url(#starGlow)" filter="url(#softGlow)" />

          {/* 6-лучевая звезда (bezier — острые изогнутые лучи) */}
          <path
            d="M 0,-130 C 5,-9 5,-9 113,-65 C 10,0 10,0 113,65 C 5,9 5,9 0,130 C -5,9 -5,9 -113,65 C -10,0 -10,0 -113,-65 C -5,-9 -5,-9 0,-130 Z"
            fill="url(#starCenter)"
            filter="url(#bloom)"
            style={{ animation: 'starPulse 3.5s ease-in-out infinite' }}
          />

          {/* Вторая 6-лучевая — меньше, повёрнута на 30° */}
          <path
            d="M 35,-61 C 5,-3 5,-3 70,0 C 5,3 5,3 35,61 C 0,6 0,6 -35,61 C -5,3 -5,3 -70,0 C -5,-3 -5,-3 -35,-61 C 0,-6 0,-6 35,-61 Z"
            fill="rgba(255,255,210,0.45)"
            filter="url(#bloom)"
            style={{ animation: 'starPulse 3.5s ease-in-out 0.5s infinite' }}
          />

          {/* Яркое ядро */}
          <circle r="18" fill="white" filter="url(#softGlow)" />
          <circle r="10" fill="white" />
        </svg>

      </div>


      {/* ── Фигурки — дети разного возраста ── */}
      <div className="absolute flex items-end gap-10 sm:gap-14"
        style={{ bottom: '28%', left: '50%', transform: 'translateX(-50%)' }}>
        {figures.map((fig, i) => (
          <div key={i} className="flex flex-col items-center" style={{
            opacity: visible.includes(i) ? 1 : 0,
            transform: visible.includes(i) ? 'translateY(0) scaleY(1)' : 'translateY(30px) scaleY(0.6)',
            transformOrigin: 'bottom center',
            transition: 'opacity 1.2s ease, transform 1.2s ease',
          }}>
            {/* Голова */}
            <div className="rounded-full mb-1" style={{
              width: fig.head, height: fig.head,
              background: fig.color,
              boxShadow: `0 0 ${fig.head + 8}px ${fig.color}60`,
            }} />
            {/* Тело */}
            <div style={{
              width: fig.head * 0.65,
              height: fig.height,
              background: `linear-gradient(to bottom, ${fig.color}dd, ${fig.color}22)`,
              borderRadius: '3px 3px 2px 2px',
            }} />
          </div>
        ))}
      </div>

      {/* Логотип */}
      <div className="absolute inset-x-0 flex flex-col items-center" style={{
        bottom: '9%',
        opacity: showLogo ? 1 : 0,
        transform: showLogo ? 'translateY(0)' : 'translateY(14px)',
        transition: 'opacity 1.2s ease, transform 1.2s ease',
      }}>
        <p className="text-white/20 text-xs tracking-[0.5em] uppercase mb-4">Платформа для умных родителей</p>
        <div className="flex items-center" style={{ gap: 12 }}>
          <svg width="32" height="32" viewBox="-14 -14 28 28" style={{ overflow: 'visible' }}>
            <path d="M 0,-12 C 1,-1 1,-1 12,0 C 1,1 1,1 0,12 C -1,1 -1,1 -12,0 C -1,-1 -1,-1 0,-12 Z" fill="#FFD700" style={{ filter: 'drop-shadow(0 0 5px rgba(255,210,50,0.7))' }} />
            <path d="M 0,-7 C 0.5,-0.5 0.5,-0.5 7,0 C 0.5,0.5 0.5,0.5 0,7 C -0.5,0.5 -0.5,0.5 -7,0 C -0.5,-0.5 -0.5,-0.5 0,-7 Z" fill="rgba(255,255,255,0.35)" transform="rotate(45)" />
            <circle r="2.5" fill="white" opacity="0.9" />
          </svg>
          <span className="flex flex-col leading-none">
            <span style={{ fontSize: 11, fontWeight: 300, letterSpacing: '0.38em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 3 }}>kids</span>
            <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.03em', background: 'linear-gradient(90deg,#fff,#e8deff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>PLANET</span>
          </span>
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%,100%{ opacity:0.05; transform:scale(0.8); }
          40%    { opacity:0.9;  transform:scale(1.35); }
          70%    { opacity:0.2;  transform:scale(1.0); }
        }
        @keyframes starPulse {
          0%,100%{ opacity:0.85; transform:scale(1); }
          50%    { opacity:1;    transform:scale(1.06); }
        }
        @keyframes starSpin {
          from { transform:translate(-50%,-50%) rotate(0deg); }
          to   { transform:translate(-50%,-50%) rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
