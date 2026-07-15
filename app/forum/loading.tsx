const CATEGORIES = ['Спорт', 'Творчество', 'Обучение', 'Советы', 'Вопросы', 'Общее']

function SkeletonLine({ w = 'w-full', h = 'h-3' }: { w?: string; h?: string }) {
  return <div className={`${w} ${h} rounded-full animate-pulse`} style={{ background: 'rgba(255,255,255,0.07)' }} />
}

export default function ForumLoading() {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16">

        {/* Шапка */}
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-2">
            <SkeletonLine w="w-48" h="h-5" />
            <SkeletonLine w="w-64" h="h-3" />
          </div>
          <div className="w-28 h-9 rounded-lg animate-pulse" style={{ background: 'rgba(255,215,0,0.15)' }} />
        </div>

        {/* Разделы */}
        <div className="rounded-xl overflow-hidden border border-white/8">
          {CATEGORIES.map((cat, ci) => (
            <div key={cat}>
              {ci > 0 && <div className="h-px bg-white/6" />}

              {/* Заголовок раздела */}
              <div className="flex items-center gap-4 px-5 py-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="w-10 h-10 rounded-xl animate-pulse flex-none" style={{ background: 'rgba(255,255,255,0.07)' }} />
                <div className="flex-1 space-y-2">
                  <SkeletonLine w="w-24" h="h-3.5" />
                  <SkeletonLine w="w-40" h="h-2.5" />
                </div>
                <div className="hidden sm:flex items-center gap-6">
                  <SkeletonLine w="w-14" h="h-2.5" />
                  <SkeletonLine w="w-24" h="h-2.5" />
                </div>
              </div>

              {/* Строки-темы */}
              {[1, 2, 3].map(i => (
                <div key={i}>
                  <div className="h-px bg-white/4" />
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_100px_140px] gap-4 px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full flex-none animate-pulse" style={{ background: 'rgba(255,255,255,0.1)' }} />
                      <div className="flex-1 space-y-1.5">
                        <SkeletonLine w="w-3/4" h="h-3" />
                        <SkeletonLine w="w-1/4" h="h-2.5" />
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center justify-center">
                      <SkeletonLine w="w-6" h="h-4" />
                    </div>
                    <div className="hidden sm:flex items-center justify-end">
                      <SkeletonLine w="w-16" h="h-2.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Статистика */}
        <div className="flex items-center gap-6 mt-4 px-1">
          <SkeletonLine w="w-20" h="h-2.5" />
          <SkeletonLine w="w-28" h="h-2.5" />
        </div>
      </div>
    </div>
  )
}
