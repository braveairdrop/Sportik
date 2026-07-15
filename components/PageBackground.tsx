export default function PageBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      {/* Тёмно-синий градиентный фон */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #0A0E1A 0%, #0D1525 45%, #0A1020 75%, #060C18 100%)' }} />

      {/* Цветные свечения */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full" style={{ background: '#3B4FCC', opacity: 0.07, filter: 'blur(120px)' }} />
      <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full" style={{ background: '#6C3AED', opacity: 0.05, filter: 'blur(120px)' }} />
      <div className="absolute -bottom-32 left-1/4 w-[500px] h-[500px] rounded-full" style={{ background: '#1A3A6C', opacity: 0.08, filter: 'blur(120px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full" style={{ background: '#0E4D8C', opacity: 0.06, filter: 'blur(100px)' }} />
    </div>
  )
}
