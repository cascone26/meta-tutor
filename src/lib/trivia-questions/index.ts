import { TriviaQuestion } from '../trivia-types'
import { GEOGRAPHY_QUESTIONS } from './geography'
import { HISTORY_QUESTIONS } from './history'
import { SCIENCE_QUESTIONS } from './science'
import { MOVIES_TV_QUESTIONS } from './movies-tv'
import { MUSIC_QUESTIONS } from './music'
import { SPORTS_QUESTIONS } from './sports'
import { LITERATURE_QUESTIONS } from './literature'
import { FOOD_DRINK_QUESTIONS } from './food-drink'
import { ART_QUESTIONS } from './art'
import { POP_CULTURE_QUESTIONS } from './pop-culture'
import { MYTHOLOGY_QUESTIONS } from './mythology'
import { PRESIDENTS_QUESTIONS } from './presidents'
import { HARRY_POTTER_QUESTIONS } from './harry-potter'
import { FANTASTIC_BEASTS_QUESTIONS } from './fantastic-beasts'
import { CURSED_CHILD_QUESTIONS } from './cursed-child'
import { HP_BEHIND_SCENES_QUESTIONS } from './hp-behind-scenes'
import { JK_ROWLING_QUESTIONS } from './jk-rowling'

export const QUESTION_BANK: TriviaQuestion[] = [
  ...GEOGRAPHY_QUESTIONS,
  ...HISTORY_QUESTIONS,
  ...SCIENCE_QUESTIONS,
  ...MOVIES_TV_QUESTIONS,
  ...MUSIC_QUESTIONS,
  ...SPORTS_QUESTIONS,
  ...LITERATURE_QUESTIONS,
  ...FOOD_DRINK_QUESTIONS,
  ...ART_QUESTIONS,
  ...POP_CULTURE_QUESTIONS,
  ...MYTHOLOGY_QUESTIONS,
  ...PRESIDENTS_QUESTIONS,
  ...HARRY_POTTER_QUESTIONS,
  ...FANTASTIC_BEASTS_QUESTIONS,
  ...CURSED_CHILD_QUESTIONS,
  ...HP_BEHIND_SCENES_QUESTIONS,
  ...JK_ROWLING_QUESTIONS,
]

export function getFullQuestionBank(): TriviaQuestion[] {
  return [...QUESTION_BANK]
}

export function getQuestionsByCategory(category: string): TriviaQuestion[] {
  const bank = getFullQuestionBank()
  if (category === 'all') return bank
  return bank.filter(q => q.category === category)
}

// Themed packs (currently just Harry Potter) get their own home under /trivia and are
// kept out of the General pack's "all categories" mix so the two packs stay separate.
export const GENERAL_EXCLUDED_CATEGORIES = ['harry-potter', 'fantastic-beasts', 'cursed-child', 'hp-behind-scenes', 'jk-rowling']

export function getGeneralQuestionBank(): TriviaQuestion[] {
  return getFullQuestionBank().filter(q => !GENERAL_EXCLUDED_CATEGORIES.includes(q.category))
}

export function getRandomQuestions(count: number, category: string = 'all', excludeIds: string[] = [], excludeCategories: string[] = []): TriviaQuestion[] {
  const bank = getFullQuestionBank()
  let pool = category === 'all' ? [...bank] : bank.filter(q => q.category === category)
  if (category === 'all' && excludeCategories.length) pool = pool.filter(q => !excludeCategories.includes(q.category))
  pool = pool.filter(q => !excludeIds.includes(q.id))

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]]
  }

  return pool.slice(0, count)
}

export function getCategoryCounts(excludeCategories: string[] = []): Record<string, { total: number; available: number }> {
  const bank = getFullQuestionBank().filter(q => !excludeCategories.includes(q.category))
  const counts: Record<string, { total: number; available: number }> = {}
  counts['all'] = { total: bank.length, available: bank.length }
  const categories = new Set(bank.map(q => q.category))
  categories.forEach(cat => {
    const catQuestions = bank.filter(q => q.category === cat)
    counts[cat] = { total: catQuestions.length, available: catQuestions.length }
  })
  return counts
}

export function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
