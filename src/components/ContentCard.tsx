'use client'

import Image from 'next/image'
import { Content } from '@/types'
import { useBookmarkStore } from '@/store/bookmarkStore'

const categoryColors: Record<string, string> = {
  영화: 'bg-red-100 text-red-700',
  드라마: 'bg-purple-100 text-purple-700',
  책: 'bg-green-100 text-green-700',
  팟캐스트: 'bg-blue-100 text-blue-700',
  유튜브: 'bg-rose-100 text-rose-700',
}

const platformColors: Record<string, string> = {
  넷플릭스: 'bg-red-500',
  '디즈니+': 'bg-blue-600',
  왓챠: 'bg-purple-500',
  티빙: 'bg-red-600',
  '쿠팡플레이': 'bg-sky-500',
  유튜브: 'bg-red-500',
  팟빵: 'bg-orange-500',
  교보문고: 'bg-green-600',
  알라딘: 'bg-teal-600',
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span className="text-xs font-semibold text-stone-600">{rating}</span>
    </div>
  )
}

export default function ContentCard({ content }: { content: Content }) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore()
  const bookmarked = isBookmarked('content', content.id)

  const toggle = () => {
    if (bookmarked) removeBookmark('content', content.id)
    else addBookmark('content', content.id)
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-shadow flex gap-3 p-3">
      <div className="relative w-20 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-stone-100">
        <Image
          src={content.image}
          alt={content.title}
          fill
          className="object-cover"
          sizes="80px"
          unoptimized
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full ${categoryColors[content.category] ?? 'bg-stone-100 text-stone-600'}`}>
              {content.category}
            </span>
            <h3 className="mt-1 font-bold text-stone-800 text-sm leading-snug line-clamp-1">{content.title}</h3>
          </div>
          <button
            onClick={toggle}
            aria-label={bookmarked ? '북마크 해제' : '북마크'}
            className="flex-shrink-0 w-7 h-7 rounded-full bg-stone-50 flex items-center justify-center transition-transform active:scale-90"
          >
            <svg
              className={`w-3.5 h-3.5 ${bookmarked ? 'text-orange-500' : 'text-stone-400'}`}
              fill={bookmarked ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>

        <p className="mt-1 text-xs text-stone-500 line-clamp-2 leading-relaxed">{content.description}</p>

        <div className="mt-2 flex items-center gap-2 flex-wrap">
          <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${platformColors[content.platform] ?? 'bg-stone-400'}`}>
            {content.platform}
          </span>
          <StarRating rating={content.rating} />
          <span className="text-[10px] text-stone-400">{content.duration}</span>
        </div>
      </div>
    </div>
  )
}
