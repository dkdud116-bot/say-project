'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useSituationStore } from '@/store/situationStore'
import { getRecommendedPlaces } from '@/lib/recommend'
import PlaceCard from '@/components/PlaceCard'
import { places } from '@/data/places'

const moodEmoji: Record<string, string> = {
  '신나는': '🎉',
  '조용한': '🍃',
  '활동적인': '🏃',
  '감성적인': '🌙',
  '맛있는 것이 먹고 싶은': '🍽️',
}

export default function PlaceResultPage() {
  const { situation } = useSituationStore()

  const recommended = useMemo(() => {
    if (!situation.mood) return places.slice(0, 6)
    return getRecommendedPlaces(situation)
  }, [situation])

  const hasInput = situation.mood !== null

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <Link href="/recommend/place/setup" className="inline-flex items-center gap-1 text-sm text-stone-400 hover:text-stone-600 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          다시 선택하기
        </Link>

        {hasInput ? (
          <>
            <div className="flex flex-wrap gap-2 mb-3">
              {situation.mood && (
                <span className="flex items-center gap-1 bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">
                  {moodEmoji[situation.mood]} {situation.mood}
                </span>
              )}
              {situation.company && (
                <span className="bg-stone-100 text-stone-600 text-xs font-semibold px-3 py-1 rounded-full">
                  {situation.company}
                </span>
              )}
              {situation.timeSlot && (
                <span className="bg-stone-100 text-stone-600 text-xs font-semibold px-3 py-1 rounded-full">
                  {situation.timeSlot}
                </span>
              )}
              {situation.weather && (
                <span className="bg-stone-100 text-stone-600 text-xs font-semibold px-3 py-1 rounded-full">
                  {situation.weather}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black text-stone-900">이런 곳 어때요?</h1>
            <p className="mt-1 text-sm text-stone-400">
              {recommended.length}개의 장소를 골랐어요.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-black text-stone-900">인기 장소</h1>
            <p className="mt-1 text-sm text-stone-400">
              <Link href="/recommend/place/setup" className="text-orange-500 font-semibold underline underline-offset-2">상황을 선택</Link>하면 더 정확한 추천을 받을 수 있어요.
            </p>
          </>
        )}
      </div>

      {/* Results */}
      {recommended.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommended.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">😅</p>
          <p className="font-bold text-stone-700">딱 맞는 장소를 찾지 못했어요.</p>
          <p className="text-sm text-stone-400 mt-1">다른 조건으로 다시 찾아볼까요?</p>
          <Link
            href="/recommend/place/setup"
            className="mt-5 inline-block bg-orange-500 text-white font-bold px-6 py-3 rounded-xl text-sm"
          >
            다시 선택하기
          </Link>
        </div>
      )}

      {/* Re-recommend CTA */}
      {recommended.length > 0 && (
        <div className="mt-8 text-center">
          <Link
            href="/recommend/place/setup"
            className="inline-flex items-center gap-2 border-2 border-stone-200 text-stone-600 font-semibold px-6 py-3 rounded-xl text-sm hover:border-orange-300 hover:text-orange-500 transition-colors"
          >
            다른 조건으로 다시 찾기
          </Link>
        </div>
      )}
    </div>
  )
}
