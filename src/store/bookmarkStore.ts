'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { BookmarkType } from '@/types'

interface BookmarkItem {
  id: string
  type: BookmarkType
  itemId: string
  savedAt: string
}

interface BookmarkStore {
  bookmarks: BookmarkItem[]
  addBookmark: (type: BookmarkType, itemId: string) => void
  removeBookmark: (type: BookmarkType, itemId: string) => void
  isBookmarked: (type: BookmarkType, itemId: string) => boolean
}

export const useBookmarkStore = create<BookmarkStore>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      addBookmark: (type, itemId) => {
        const id = `${type}-${itemId}`
        if (get().isBookmarked(type, itemId)) return
        set((state) => ({
          bookmarks: [
            ...state.bookmarks,
            { id, type, itemId, savedAt: new Date().toISOString() },
          ],
        }))
      },
      removeBookmark: (type, itemId) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter(
            (b) => !(b.type === type && b.itemId === itemId)
          ),
        }))
      },
      isBookmarked: (type, itemId) => {
        return get().bookmarks.some((b) => b.type === type && b.itemId === itemId)
      },
    }),
    { name: 'onulmwohae-bookmarks' }
  )
)
