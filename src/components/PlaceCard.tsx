'use client'

import Image from 'next/image'
import { Place } from '@/types'
import { useBookmarkStore } from '@/store/bookmarkStore'

const categoryColors: Record<string, string> = {
  카페: 'bg-amber-100 text-amber-700',
  전시: 'bg-violet-100 text-violet-700',
  맛집: 'bg-rose-100 text-rose-700',
  공원: 'bg-green-100 text-green-700',
  팝업: 'bg-sky-100 text-sky-700',
  운동: 'bg-blue-100 text-blue-700',
  쇼핑: 'bg-pink-100 text-pink-700',
  문화: 'bg-orange-100 text-orange-700',
}

export default function PlaceCard({ place }: { place: Place }) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore()
  const bookmarked = isBookmarked('place', place.id)

  const toggle = () => {
    if (bookmarked) removeBookmark('place', place.id)
    else addBookmark('place', place.id)
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
      <div className="relative h-44 bg-stone-100">
        <Image
          src={place.image}
          alt={place.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
        />
        <button
          onClick={toggle}
          aria-label={bookmarked ? '북마크 해제' : '북마크'}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm transition-transform active:scale-90"
        >
          <svg
            className={`w-4 h-4 ${bookmarked ? 'text-orange-500' : 'text-stone-400'}`}
            fill={bookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColors[place.category] ?? 'bg-stone-100 text-stone-600'}`}>
          {place.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-stone-800 text-base leading-snug">{place.name}</h3>
        <p className="mt-1 text-xs text-stone-500 line-clamp-2 leading-relaxed">{place.description}</p>

        <div className="mt-3 flex flex-wrap gap-1">
          {place.tags.map((tag) => (
            <span key={tag} className="text-[11px] text-stone-500 bg-stone-50 px-2 py-0.5 rounded-full border border-stone-100">
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-stone-400 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {place.hours}
          </span>
          <a
            href={place.naverMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-0.5"
          >
            지도 보기
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
