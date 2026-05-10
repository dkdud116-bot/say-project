export type Mood = '신나는' | '조용한' | '활동적인' | '감성적인' | '맛있는 것이 먹고 싶은'
export type Company = '혼자' | '둘이' | '셋 이상'
export type DayType = '평일' | '주말'
export type TimeSlot = '오전' | '오후' | '저녁'
export type Weather = '맑음' | '흐림' | '비/눈'

export interface SituationInput {
  mood: Mood | null
  company: Company | null
  dayType: DayType | null
  timeSlot: TimeSlot | null
  weather: Weather | null
}

export type PlaceCategory = '카페' | '전시' | '맛집' | '공원' | '팝업' | '운동' | '쇼핑' | '문화'

export interface Place {
  id: string
  name: string
  category: PlaceCategory
  image: string
  description: string
  address: string
  hours: string
  tags: string[]
  moods: Mood[]
  company: Company[]
  timeSlots: TimeSlot[]
  weather: Weather[]
  indoor: boolean
  naverMapUrl: string
}

export type ContentCategory = '영화' | '드라마' | '책' | '팟캐스트' | '유튜브'

export interface Content {
  id: string
  title: string
  category: ContentCategory
  image: string
  description: string
  platform: string
  duration: string
  rating: number
  tags: string[]
  moods: Mood[]
  company: Company[]
}

export type BookmarkType = 'place' | 'content'

export interface Bookmark {
  id: string
  type: BookmarkType
  itemId: string
  savedAt: string
}
