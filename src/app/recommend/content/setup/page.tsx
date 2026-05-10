'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import OptionButton from '@/components/OptionButton'
import { useSituationStore } from '@/store/situationStore'
import type { Mood, Company, DayType, TimeSlot, Weather } from '@/types'

const moods: { label: Mood; emoji: string }[] = [
  { label: '신나는', emoji: '🎉' },
  { label: '조용한', emoji: '🍃' },
  { label: '활동적인', emoji: '🏃' },
  { label: '감성적인', emoji: '🌙' },
  { label: '맛있는 것이 먹고 싶은', emoji: '🍽️' },
]

const companies: { label: Company; emoji: string }[] = [
  { label: '혼자', emoji: '🧍' },
  { label: '둘이', emoji: '👫' },
  { label: '셋 이상', emoji: '👥' },
]

export default function ContentSetupPage() {
  const router = useRouter()
  const { setSituation } = useSituationStore()

  const [mood, setMood] = useState<Mood | null>(null)
  const [company, setCompany] = useState<Company | null>(null)

  const canSubmit = mood && company

  const handleSubmit = () => {
    if (!canSubmit) return
    setSituation({
      mood,
      company,
      dayType: null,
      timeSlot: null,
      weather: null,
    })
    router.push('/recommend/content/result')
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="mb-8">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-widest">콘텐츠 추천</p>
        <h1 className="mt-1 text-2xl font-black text-stone-900">오늘은 집에서 뭐 볼까요?</h1>
        <p className="mt-1.5 text-sm text-stone-400">기분과 상황만 알려주시면 딱 맞는 콘텐츠를 골라드려요.</p>
      </div>

      {/* 기분 */}
      <section className="mb-7">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          지금 기분이 어때요?
          {mood && <span className="ml-2 text-violet-500">✓</span>}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {moods.slice(0, 3).map((m) => (
            <OptionButton key={m.label} label={m.label} emoji={m.emoji} selected={mood === m.label} onClick={() => setMood(m.label)} />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {moods.slice(3).map((m) => (
            <OptionButton key={m.label} label={m.label} emoji={m.emoji} selected={mood === m.label} onClick={() => setMood(m.label)} />
          ))}
        </div>
      </section>

      {/* 인원 */}
      <section className="mb-9">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          혼자 볼 건가요?
          {company && <span className="ml-2 text-violet-500">✓</span>}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {companies.map((c) => (
            <OptionButton key={c.label} label={c.label} emoji={c.emoji} selected={company === c.label} onClick={() => setCompany(c.label)} />
          ))}
        </div>
      </section>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className="w-full py-4 rounded-2xl font-bold text-base transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed bg-violet-500 hover:bg-violet-600 text-white shadow-lg shadow-violet-200"
      >
        {canSubmit ? '콘텐츠 추천 받기 →' : '모두 선택해주세요'}
      </button>
    </div>
  )
}
