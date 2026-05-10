import { Place, Content, SituationInput } from '@/types'
import { places } from '@/data/places'
import { contents } from '@/data/contents'

function scorePlaceBySituation(place: Place, situation: SituationInput): number {
  let score = 0
  if (situation.mood && place.moods.includes(situation.mood)) score += 3
  if (situation.company && place.company.includes(situation.company)) score += 2
  if (situation.timeSlot && place.timeSlots.includes(situation.timeSlot)) score += 1
  if (situation.weather) {
    if (place.weather.includes(situation.weather)) {
      score += 1
    } else if (situation.weather === '비/눈' && place.indoor) {
      score += 1
    } else if (situation.weather === '비/눈' && !place.indoor) {
      score -= 2
    }
  }
  return score
}

function scoreContentBySituation(content: Content, situation: SituationInput): number {
  let score = 0
  if (situation.mood && content.moods.includes(situation.mood)) score += 3
  if (situation.company && content.company.includes(situation.company)) score += 2
  return score
}

export function getRecommendedPlaces(situation: SituationInput): Place[] {
  const scored = places.map((p) => ({
    place: p,
    score: scorePlaceBySituation(p, situation),
  }))
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.place)
    .slice(0, 9)
}

export function getRecommendedContents(situation: SituationInput): Content[] {
  const scored = contents.map((c) => ({
    content: c,
    score: scoreContentBySituation(c, situation),
  }))
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.content)
    .slice(0, 9)
}
