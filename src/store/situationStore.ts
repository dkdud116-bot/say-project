'use client'

import { create } from 'zustand'
import { SituationInput } from '@/types'

interface SituationStore {
  situation: SituationInput
  setSituation: (situation: SituationInput) => void
  resetSituation: () => void
}

const defaultSituation: SituationInput = {
  mood: null,
  company: null,
  dayType: null,
  timeSlot: null,
  weather: null,
}

export const useSituationStore = create<SituationStore>((set) => ({
  situation: defaultSituation,
  setSituation: (situation) => set({ situation }),
  resetSituation: () => set({ situation: defaultSituation }),
}))
