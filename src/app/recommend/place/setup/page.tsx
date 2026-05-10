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

const dayTypes: { label: DayType; emoji: string }[] = [
  { label: '평일', emoji: '💼' },
  { label: '주말', emoji: '🌅' },
]

const timeSlots: { label: TimeSlot; emoji: string }[] = [
  { label: '오전', emoji: '☀️' },
  { label: '오후', emoji: '🌤' },
  { label: '저녁', emoji: '🌆' },
]

const weathers: { label: Weather; emoji: string }[] = [
  { label: '맑음', emoji: '☀️' },
  { label: '흐림', emoji: '⛅' },
  { label: '비/눈', emoji: '🌧' },
]

export default function PlaceSetupPage() {
  const router = useRouter()
  const { setSituation } = useSituationStore()

  const [mood, setMood] = useState<Mood | null>(null)
  const [company, setCompany] = useState<Company | null>(null)
  const [dayType, setDayType] = useState<DayType | null>(null)
  const [timeSlot, setTimeSlot] = useState<TimeSlot | null>(null)
  const [weather, setWeather] = useState<Weather | null>(null)

  const canSubmit = mood && company && dayType && timeSlot && weather

  const handleSubmit = () => {
    if (!canSubmit) return
    setSituation({ mood, company, dayType, timeSlot, weather })
    router.push('/recommend/place/result')
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="mb-8">
        <p className="text-xs font-semibold text-orange-500 uppercase tracking-widest">장소 추천</p>
        <h1 className="mt-1 text-2xl font-black text-stone-900">어떤 하루를 보내고 싶나요?</h1>
        <p className="mt-1.5 text-sm text-stone-400">아래 항목을 선택하면 딱 맞는 장소를 골라드려요.</p>
      </div>

      {/* 기분 */}
      <section className="mb-7">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          지금 기분이 어때요?
          {mood && <span className="ml-2 text-orange-500">✓</span>}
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
      <section className="mb-7">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          누구와 함께 하나요?
          {company && <span className="ml-2 text-orange-500">✓</span>}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {companies.map((c) => (
            <OptionButton key={c.label} label={c.label} emoji={c.emoji} selected={company === c.label} onClick={() => setCompany(c.label)} />
          ))}
        </div>
      </section>

      {/* 요일 */}
      <section className="mb-7">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          평일인가요, 주말인가요?
          {dayType && <span className="ml-2 text-orange-500">✓</span>}
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {dayTypes.map((d) => (
            <OptionButton key={d.label} label={d.label} emoji={d.emoji} selected={dayType === d.label} onClick={() => setDayType(d.label)} />
          ))}
        </div>
      </section>

      {/* 시간대 */}
      <section className="mb-7">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          언제 떠날 건가요?
          {timeSlot && <span className="ml-2 text-orange-500">✓</span>}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((t) => (
            <OptionButton key={t.label} label={t.label} emoji={t.emoji} selected={timeSlot === t.label} onClick={() => setTimeSlot(t.label)} />
          ))}
        </div>
      </section>

      {/* 날씨 */}
      <section className="mb-9">
        <h2 className="text-sm font-bold text-stone-700 mb-3">
          오늘 날씨는 어때요?
          {weather && <span className="ml-2 text-orange-500">✓</span>}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {weathers.map((w) => (
            <OptionButton key={w.label} label={w.label} emoji={w.emoji} selected={weather === w.label} onClick={() => setWeather(w.label)} />
          ))}
        </div>
      </section>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className="w-full py-4 rounded-2xl font-bold text-base transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200"
      >
        {canSubmit ? '장소 추천 받기 →' : '모두 선택해주세요'}
      </button>
    </div>
  )
}
