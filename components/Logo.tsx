import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  href?: string
}

export default function Logo({ size = 'md' }: LogoProps) {
  const href = '/'
  const scales = {
    sm: { star: 36, kidsSize: 14, planetSize: 9,  gap: 10 },
    md: { star: 48, kidsSize: 20, planetSize: 12, gap: 13 },
    lg: { star: 64, kidsSize: 28, planetSize: 17, gap: 16 },
  }
  const s = scales[size]
  const uid = `logo-${size}`

  const inner = (
    <span className="flex items-center group" style={{ gap: s.gap }}>
      {/* 6-pointed star */}
      <svg width={s.star} height={s.star} viewBox="-14 -14 28 28" style={{ overflow: 'visible', flexShrink: 0, animation: 'spin-slow 12s linear infinite' }}>
        <defs>
          <radialGradient id={`${uid}-g`} cx="30%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#fff9e0" />
            <stop offset="40%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#FFA500" />
          </radialGradient>
          <filter id={`${uid}-glow`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* outer 6-point star */}
        <path
          d="M 0,-12 C 0.46,-0.83 0.46,-0.83 10.43,-6.0 C 0.92,0 0.92,0 10.43,6.0 C 0.46,0.83 0.46,0.83 0,12 C -0.46,0.83 -0.46,0.83 -10.43,6.0 C -0.92,0 -0.92,0 -10.43,-6.0 C -0.46,-0.83 -0.46,-0.83 0,-12 Z"
          fill={`url(#${uid}-g)`}
          filter={`url(#${uid}-glow)`}
        />
        {/* inner highlight layer, rotated 30° */}
        <path
          d="M 3.23,-5.63 C 0.46,-0.28 0.46,-0.28 6.46,0 C 0.46,0.28 0.46,0.28 3.23,5.63 C 0,0.55 0,0.55 -3.23,5.63 C -0.46,0.28 -0.46,0.28 -6.46,0 C -0.46,-0.28 -0.46,-0.28 -3.23,-5.63 C 0,-0.55 0,-0.55 3.23,-5.63 Z"
          fill="rgba(255,255,230,0.45)"
        />
        <circle r="2" fill="rgba(255,255,255,0.9)" />
      </svg>

      {/* Text */}
      <span className="select-none" style={{
        fontSize: s.kidsSize,
        fontWeight: 900,
        letterSpacing: '-0.02em',
        lineHeight: 1,
        background: 'linear-gradient(90deg, #FFD700 0%, #FFA040 55%, #ffffff 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textTransform: 'uppercase',
      }}>
        Sportik
      </span>
    </span>
  )

  return (
    <Link href={href} className="transition-opacity hover:opacity-80">
      {inner}
    </Link>
  )
}
