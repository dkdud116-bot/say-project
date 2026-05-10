import Link from 'next/link'

const steps = [
  { emoji: '🤔', title: '상황 선택', desc: '기분, 인원, 날씨를\n간단히 알려주세요' },
  { emoji: '✨', title: '맞춤 추천', desc: '딱 맞는 장소와\n콘텐츠를 골라드려요' },
  { emoji: '🎉', title: '즐기면 끝', desc: '저장하고 공유하며\n여가를 즐겨요' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-12 pb-10 md:pt-20 md:pb-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
            평일·주말 여가 고민 해결
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-stone-900 tracking-tight leading-tight">
            오늘<br />
            <span className="text-orange-500">뭐해?</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-stone-500 leading-relaxed">
            지금 기분에 딱 맞는 장소와 콘텐츠를<br className="md:hidden" /> 바로 찾아드릴게요.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/recommend/place/setup"
              className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-2xl text-base transition-colors shadow-lg shadow-orange-200 active:scale-95"
            >
              <span className="text-xl">📍</span>
              장소 추천 받기
            </Link>
            <Link
              href="/recommend/content/setup"
              className="flex items-center justify-center gap-2 bg-white hover:bg-stone-50 text-stone-700 font-bold px-8 py-4 rounded-2xl text-base border-2 border-stone-200 transition-colors active:scale-95"
            >
              <span className="text-xl">🎬</span>
              콘텐츠 추천 받기
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-10 max-w-2xl mx-auto">
        <h2 className="text-center text-sm font-semibold text-stone-400 uppercase tracking-widest mb-8">
          이렇게 사용해요
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-stone-100 flex items-center justify-center mx-auto text-2xl">
                {step.emoji}
              </div>
              <p className="mt-3 text-xs font-bold text-stone-700">{step.title}</p>
              <p className="mt-1 text-[11px] text-stone-400 leading-relaxed whitespace-pre-line">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category quick links */}
      <section className="px-4 py-8 max-w-2xl mx-auto">
        <h2 className="text-center text-sm font-semibold text-stone-400 uppercase tracking-widest mb-6">
          어디서 뭐 할까요?
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/recommend/place/setup"
            className="group relative overflow-hidden bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-6 text-white"
          >
            <div className="text-3xl mb-2">📍</div>
            <p className="font-bold text-lg leading-tight">장소 추천</p>
            <p className="text-orange-100 text-sm mt-1">카페, 전시, 맛집, 공원</p>
            <div className="absolute -bottom-4 -right-4 text-6xl opacity-20 group-hover:scale-110 transition-transform">
              🗺
            </div>
          </Link>
          <Link
            href="/recommend/content/setup"
            className="group relative overflow-hidden bg-gradient-to-br from-violet-400 to-violet-600 rounded-2xl p-6 text-white"
          >
            <div className="text-3xl mb-2">🎬</div>
            <p className="font-bold text-lg leading-tight">콘텐츠 추천</p>
            <p className="text-violet-100 text-sm mt-1">영화, 드라마, 책, 팟캐스트</p>
            <div className="absolute -bottom-4 -right-4 text-6xl opacity-20 group-hover:scale-110 transition-transform">
              📺
            </div>
          </Link>
        </div>
      </section>

      {/* Mood banner */}
      <section className="px-4 py-8 max-w-2xl mx-auto">
        <div className="bg-stone-900 rounded-2xl p-6 text-white flex items-center justify-between">
          <div>
            <p className="text-stone-400 text-xs mb-1">마음이 정해졌다면</p>
            <p className="font-bold text-lg">지금 바로 시작해볼까요?</p>
          </div>
          <Link
            href="/recommend/place/setup"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors flex-shrink-0"
          >
            시작하기
          </Link>
        </div>
      </section>

      <div className="h-4" />
    </div>
  )
}
