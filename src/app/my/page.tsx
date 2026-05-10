'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useBookmarkStore } from '@/store/bookmarkStore'
import { places } from '@/data/places'
import { contents } from '@/data/contents'
import PlaceCard from '@/components/PlaceCard'
import ContentCard from '@/components/ContentCard'

type Tab = 'place' | 'content'

export default function MyPage() {
  const [activeTab, setActiveTab] = useState<Tab>('place')
  const { bookmarks } = useBookmarkStore()

  const placeBookmarks = bookmarks.filter((b) => b.type === 'place')
  const contentBookmarks = bookmarks.filter((b) => b.type === 'content')

  const bookmarkedPlaces = placeBookmarks
    .map((b) => places.find((p) => p.id === b.itemId))
    .filter(Boolean) as typeof places

  const bookmarkedContents = contentBookmarks
    .map((b) => contents.find((c) => c.id === b.itemId))
    .filter(Boolean) as typeof contents

  const isEmpty = bookmarks.length === 0

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-stone-900">저장한 곳</h1>
        <p className="mt-1 text-sm text-stone-400">
          북마크한 장소와 콘텐츠를 모아봤어요.
        </p>
      </div>

      {isEmpty ? (
        <div className="text-center py-24">
          <p className="text-5xl mb-4">📌</p>
          <p className="font-bold text-stone-700">아직 저장한 항목이 없어요.</p>
          <p className="text-sm text-stone-400 mt-1">마음에 드는 장소나 콘텐츠를 북마크해보세요!</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/recommend/place/setup"
              className="bg-orange-500 text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-orange-600 transition-colors"
            >
              장소 추천 받기
            </Link>
            <Link
              href="/recommend/content/setup"
              className="bg-violet-500 text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-violet-600 transition-colors"
            >
              콘텐츠 추천 받기
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex bg-stone-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => setActiveTab('place')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'place'
                  ? 'bg-white text-orange-500 shadow-sm'
                  : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              📍 장소 {placeBookmarks.length > 0 && <span className="ml-1 text-xs">({placeBookmarks.length})</span>}
            </button>
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'content'
                  ? 'bg-white text-violet-500 shadow-sm'
                  : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              🎬 콘텐츠 {contentBookmarks.length > 0 && <span className="ml-1 text-xs">({contentBookmarks.length})</span>}
            </button>
          </div>

          {/* Place tab */}
          {activeTab === 'place' && (
            <>
              {bookmarkedPlaces.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {bookmarkedPlaces.map((place) => (
                    <PlaceCard key={place.id} place={place} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-4xl mb-3">📍</p>
                  <p className="text-stone-500 text-sm">저장한 장소가 없어요.</p>
                  <Link
                    href="/recommend/place/setup"
                    className="mt-4 inline-block text-orange-500 font-semibold text-sm underline underline-offset-2"
                  >
                    장소 추천 받기
                  </Link>
                </div>
              )}
            </>
          )}

          {/* Content tab */}
          {activeTab === 'content' && (
            <>
              {bookmarkedContents.length > 0 ? (
                <div className="space-y-3">
                  {bookmarkedContents.map((content) => (
                    <ContentCard key={content.id} content={content} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-4xl mb-3">🎬</p>
                  <p className="text-stone-500 text-sm">저장한 콘텐츠가 없어요.</p>
                  <Link
                    href="/recommend/content/setup"
                    className="mt-4 inline-block text-violet-500 font-semibold text-sm underline underline-offset-2"
                  >
                    콘텐츠 추천 받기
                  </Link>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  )
}
