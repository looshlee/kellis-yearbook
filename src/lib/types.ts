export interface YearbookEntry {
  id: string
  name: string
  nickname?: string
  message: string
  superlative?: string
  quote?: string
  photo: string | null
  themeColor: string
  timestamp: number
  githubUsername: string
}

export type ThemeColor = 'blue' | 'pink' | 'sunset' | 'purple' | 'gold' | 'lavender'

export const THEME_COLORS: Record<ThemeColor, { name: string; gradient: string; text: string }> = {
  blue: {
    name: 'Baby Blue Frost',
    gradient: 'gradient-metallic-blue',
    text: 'text-foreground'
  },
  pink: {
    name: 'Bubblegum Pink',
    gradient: 'gradient-hot-pink',
    text: 'text-white'
  },
  sunset: {
    name: 'Pink Sunset',
    gradient: 'gradient-sunset',
    text: 'text-white'
  },
  purple: {
    name: 'Lavender Dream',
    gradient: 'gradient-purple',
    text: 'text-foreground'
  },
  gold: {
    name: 'Pearly Gold',
    gradient: 'gradient-gold',
    text: 'text-foreground'
  },
  lavender: {
    name: 'Soft Lavender',
    gradient: 'gradient-lime',
    text: 'text-foreground'
  }
}
