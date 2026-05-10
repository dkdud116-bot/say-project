'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useBookmarkStore } from '@/store/bookmarkStore'

const navItems = [
  {
    href: '/',
    label: '홈',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-stone-400'}`} fill={active ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    href: '/recommend/place/setup',
    label: '장소',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-stone-400'}`} fill={active ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    href: '/recommend/content/setup',
    label: '콘텐츠',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-stone-400'}`} fill={active ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
  },
  {
    href: '/my',
    label: '저장',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-orange-500' : 'text-stone-400'}`} fill={active ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
  },
]

export default function Navigation() {
  const pathname = usePathname()
  const bookmarks = useBookmarkStore((s) => s.bookmarks)

  return (
    <>
      {/* Desktop top nav */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-stone-100">
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between px-6 h-16">
          <Link href="/" className="text-xl font-bold text-orange-500 tracking-tight">
            오늘 뭐해?
          </Link>
          <nav className="flex items-center gap-1">
            <Link href="/recommend/place/setup" className="px-4 py-2 rounded-full text-sm font-medium text-stone-600 hover:bg-orange-50 hover:text-orange-500 transition-colors">
              장소 추천
            </Link>
            <Link href="/recommend/content/setup" className="px-4 py-2 rounded-full text-sm font-medium text-stone-600 hover:bg-orange-50 hover:text-orange-500 transition-colors">
              콘텐츠 추천
            </Link>
            <Link href="/my" className="relative px-4 py-2 rounded-full text-sm font-medium text-stone-600 hover:bg-orange-50 hover:text-orange-500 transition-colors">
              저장한 곳
              {bookmarks.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {bookmarks.length}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-stone-100 safe-area-inset-bottom">
        <div className="flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href.split('/setup')[0]))
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex-1 flex flex-col items-center py-2 gap-0.5"
              >
                <div className="relative">
                  {item.icon(isActive)}
                  {item.href === '/my' && bookmarks.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                      {bookmarks.length > 9 ? '9+' : bookmarks.length}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-medium ${isActive ? 'text-orange-500' : 'text-stone-400'}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
