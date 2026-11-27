import type { Promotion } from '@/types'

export interface HolidayPreset {
  id: string
  name: string
  region: 'US & UK' | 'US' | 'UK'
  emoji: string
  badgeLabel: string
  defaultTitle: string
  defaultTagline: string
  defaultDescription: string
  keywords: string[]
  cardGradient: string
  borderClass: string
  badgeClass: string
  accentTextClass: string
  glowShadow: string
}

export const US_UK_HOLIDAY_PRESETS: HolidayPreset[] = [
  {
    id: 'black_friday',
    name: 'Black Friday',
    region: 'US & UK',
    emoji: '🏷️',
    badgeLabel: 'Black Friday Special',
    defaultTitle: 'Black Friday Mega Bonus',
    defaultTagline: 'Limited Time Black Friday Deal',
    defaultDescription: 'Celebrate Black Friday with an exclusive bonus boost on your game loads!',
    keywords: ['black friday', 'blackfriday'],
    cardGradient: 'from-amber-500/25 via-yellow-500/10 to-zinc-950/90',
    borderClass: 'border-amber-400/50 hover:border-amber-300/80',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(245,158,11,0.22)]',
  },
  {
    id: 'cyber_monday',
    name: 'Cyber Monday',
    region: 'US & UK',
    emoji: '⚡',
    badgeLabel: 'Cyber Monday Deal',
    defaultTitle: 'Cyber Monday Flash Bonus',
    defaultTagline: '24-Hour Cyber Monday Special',
    defaultDescription: 'Power up your Cyber Monday with instant extra credits on every load!',
    keywords: ['cyber monday', 'cybermonday'],
    cardGradient: 'from-cyan-500/25 via-blue-600/15 to-slate-950/90',
    borderClass: 'border-cyan-400/50 hover:border-cyan-300/80',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    accentTextClass: 'text-cyan-300',
    glowShadow: 'shadow-[0_0_28px_rgba(6,182,212,0.25)]',
  },
  {
    id: 'christmas',
    name: 'Christmas',
    region: 'US & UK',
    emoji: '🎄',
    badgeLabel: 'Christmas Special',
    defaultTitle: 'Merry Christmas Bonus',
    defaultTagline: 'Festive Christmas Holiday Offer',
    defaultDescription: 'Unwrap extra holiday credits this Christmas season on your favorite games!',
    keywords: ['christmas', 'xmas', 'santa', 'holiday cheer'],
    cardGradient: 'from-red-600/25 via-emerald-600/15 to-amber-500/10',
    borderClass: 'border-red-400/50 hover:border-emerald-400/70',
    badgeClass: 'bg-red-500/20 text-red-300 border-red-400/40',
    accentTextClass: 'text-emerald-300',
    glowShadow: 'shadow-[0_0_28px_rgba(239,68,68,0.22)]',
  },
  {
    id: 'halloween',
    name: 'Halloween',
    region: 'US & UK',
    emoji: '🎃',
    badgeLabel: 'Halloween Special',
    defaultTitle: 'Spooky Halloween Bonus',
    defaultTagline: 'No Tricks, All Treats Bonus',
    defaultDescription: 'Enjoy wickedly big bonus credits this Halloween night!',
    keywords: ['halloween', 'spooky', 'trick or treat', 'october 31'],
    cardGradient: 'from-orange-600/25 via-purple-700/20 to-zinc-950/90',
    borderClass: 'border-orange-500/50 hover:border-orange-400/80',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    accentTextClass: 'text-orange-400',
    glowShadow: 'shadow-[0_0_28px_rgba(249,115,22,0.25)]',
  },
  {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    region: 'US',
    emoji: '🦃',
    badgeLabel: 'Thanksgiving Special',
    defaultTitle: 'Thanksgiving Feast Bonus',
    defaultTagline: 'US Thanksgiving Holiday Bonus',
    defaultDescription: 'We are thankful for our players! Enjoy extra bonus credits this Thanksgiving.',
    keywords: ['thanksgiving', 'turkey day'],
    cardGradient: 'from-amber-600/25 via-orange-600/15 to-stone-950/90',
    borderClass: 'border-amber-500/50 hover:border-amber-400/80',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    accentTextClass: 'text-amber-400',
    glowShadow: 'shadow-[0_0_28px_rgba(217,119,6,0.24)]',
  },
  {
    id: 'new_year',
    name: "New Year's",
    region: 'US & UK',
    emoji: '🎆',
    badgeLabel: "New Year's Celebration",
    defaultTitle: 'Happy New Year Bonus',
    defaultTagline: 'Ring in the New Year with Extra Credits',
    defaultDescription: 'Kick off the New Year with a bang and claim your festive load bonus!',
    keywords: ['new year', 'newyear', 'nye'],
    cardGradient: 'from-indigo-500/25 via-amber-400/15 to-slate-950/90',
    borderClass: 'border-indigo-400/50 hover:border-amber-300/70',
    badgeClass: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(99,102,241,0.25)]',
  },
  {
    id: 'valentines',
    name: "Valentine's Day",
    region: 'US & UK',
    emoji: '💘',
    badgeLabel: "Valentine's Special",
    defaultTitle: "Valentine's Day Bonus",
    defaultTagline: 'Spread the Love Holiday Offer',
    defaultDescription: "Feel the love this Valentine's Day with sweet extra credits on your loads!",
    keywords: ['valentine', 'cupid'],
    cardGradient: 'from-rose-500/25 via-pink-600/15 to-slate-950/90',
    borderClass: 'border-rose-400/50 hover:border-pink-300/80',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
    accentTextClass: 'text-rose-300',
    glowShadow: 'shadow-[0_0_28px_rgba(244,63,94,0.25)]',
  },
  {
    id: 'st_patricks',
    name: "St. Patrick's Day",
    region: 'US & UK',
    emoji: '☘️',
    badgeLabel: "St. Patrick's Special",
    defaultTitle: "St. Patrick's Lucky Bonus",
    defaultTagline: 'Luck of the Irish Load Bonus',
    defaultDescription: "Find your pot of gold this St. Patrick's Day with lucky bonus credits!",
    keywords: ['patrick', 'shamrock', 'irish', 'lucky'],
    cardGradient: 'from-emerald-500/25 via-green-600/15 to-slate-950/90',
    borderClass: 'border-emerald-400/50 hover:border-emerald-300/80',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    accentTextClass: 'text-emerald-300',
    glowShadow: 'shadow-[0_0_28px_rgba(16,185,129,0.25)]',
  },
  {
    id: 'easter',
    name: 'Easter',
    region: 'US & UK',
    emoji: '🐣',
    badgeLabel: 'Easter Special',
    defaultTitle: 'Easter Egg Hunt Bonus',
    defaultTagline: 'Spring Easter Holiday Bonus',
    defaultDescription: 'Hop into Easter weekend with extra bonus credits on every game load!',
    keywords: ['easter', 'spring break'],
    cardGradient: 'from-fuchsia-500/20 via-cyan-500/15 to-slate-950/90',
    borderClass: 'border-fuchsia-400/45 hover:border-cyan-300/75',
    badgeClass: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40',
    accentTextClass: 'text-cyan-300',
    glowShadow: 'shadow-[0_0_28px_rgba(217,70,239,0.22)]',
  },
  {
    id: 'independence_day',
    name: '4th of July',
    region: 'US',
    emoji: '🇺🇸',
    badgeLabel: '4th of July Special',
    defaultTitle: '4th of July Fireworks Bonus',
    defaultTagline: 'US Independence Day Celebration',
    defaultDescription: 'Celebrate the 4th of July with explosive bonus credits on your loads!',
    keywords: ['4th of july', 'july 4', 'fourth of july', 'independence day'],
    cardGradient: 'from-blue-600/25 via-red-600/20 to-slate-950/90',
    borderClass: 'border-blue-400/50 hover:border-red-400/75',
    badgeClass: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
    accentTextClass: 'text-red-300',
    glowShadow: 'shadow-[0_0_28px_rgba(59,130,246,0.25)]',
  },
  {
    id: 'memorial_day',
    name: 'Memorial Day',
    region: 'US',
    emoji: '🎖️',
    badgeLabel: 'Memorial Day Weekend',
    defaultTitle: 'Memorial Day Weekend Bonus',
    defaultTagline: 'US Memorial Day Holiday Offer',
    defaultDescription: 'Enjoy long-weekend gaming with special Memorial Day load bonuses!',
    keywords: ['memorial day'],
    cardGradient: 'from-blue-700/25 via-amber-500/15 to-slate-950/90',
    borderClass: 'border-blue-400/50 hover:border-amber-300/70',
    badgeClass: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(37,99,235,0.24)]',
  },
  {
    id: 'labor_day',
    name: 'Labor Day',
    region: 'US',
    emoji: '⭐',
    badgeLabel: 'Labor Day Special',
    defaultTitle: 'Labor Day Weekend Bonus',
    defaultTagline: 'US Labor Day Holiday Deal',
    defaultDescription: 'Relax this Labor Day weekend with extra bonus credits on every top-up!',
    keywords: ['labor day', 'labour day'],
    cardGradient: 'from-sky-500/25 via-amber-500/15 to-slate-950/90',
    borderClass: 'border-sky-400/50 hover:border-sky-300/80',
    badgeClass: 'bg-sky-500/20 text-sky-200 border-sky-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(14,165,233,0.24)]',
  },
  {
    id: 'boxing_day',
    name: 'Boxing Day',
    region: 'UK',
    emoji: '🎁',
    badgeLabel: 'UK Boxing Day Special',
    defaultTitle: 'Boxing Day Mega Bonus',
    defaultTagline: 'UK Boxing Day Holiday Deal',
    defaultDescription: 'Keep the festive wins going with our exclusive UK Boxing Day bonus!',
    keywords: ['boxing day'],
    cardGradient: 'from-rose-600/25 via-amber-500/15 to-slate-950/90',
    borderClass: 'border-rose-400/50 hover:border-amber-400/75',
    badgeClass: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(225,29,72,0.24)]',
  },
  {
    id: 'bonfire_night',
    name: 'Bonfire Night',
    region: 'UK',
    emoji: '🎇',
    badgeLabel: 'UK Bonfire Night Special',
    defaultTitle: 'Bonfire Night Spark Bonus',
    defaultTagline: 'Guy Fawkes Night UK Special',
    defaultDescription: 'Light up the night with fiery bonus credits this Bonfire Night!',
    keywords: ['bonfire', 'guy fawkes'],
    cardGradient: 'from-orange-500/25 via-red-600/15 to-slate-950/90',
    borderClass: 'border-orange-400/50 hover:border-amber-400/80',
    badgeClass: 'bg-orange-500/20 text-orange-200 border-orange-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(234,88,12,0.24)]',
  },
  {
    id: 'super_bowl',
    name: 'Super Bowl',
    region: 'US',
    emoji: '🏈',
    badgeLabel: 'Super Bowl Game Day',
    defaultTitle: 'Super Bowl Sunday Bonus',
    defaultTagline: 'Big Game Day Bonus Offer',
    defaultDescription: 'Score big on Game Day with an exclusive Super Bowl load bonus!',
    keywords: ['super bowl', 'superbowl', 'game day'],
    cardGradient: 'from-emerald-600/25 via-amber-500/15 to-slate-950/90',
    borderClass: 'border-emerald-400/50 hover:border-amber-400/75',
    badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
    accentTextClass: 'text-amber-300',
    glowShadow: 'shadow-[0_0_28px_rgba(16,185,129,0.24)]',
  },
  {
    id: 'mothers_fathers_day',
    name: "Mother's / Father's Day",
    region: 'US & UK',
    emoji: '💐',
    badgeLabel: 'Holiday Appreciation',
    defaultTitle: 'Holiday Appreciation Bonus',
    defaultTagline: 'Special Family Holiday Offer',
    defaultDescription: 'Celebrate this special weekend with extra bonus credits on your loads!',
    keywords: ["mother's day", 'mothers day', "father's day", 'fathers day'],
    cardGradient: 'from-pink-500/20 via-purple-500/15 to-slate-950/90',
    borderClass: 'border-pink-400/45 hover:border-purple-300/75',
    badgeClass: 'bg-pink-500/20 text-pink-200 border-pink-400/40',
    accentTextClass: 'text-pink-300',
    glowShadow: 'shadow-[0_0_28px_rgba(236,72,153,0.22)]',
  },
]

export interface ResolvedPromoTheme {
  isHoliday: boolean
  holidayRegion?: 'US & UK' | 'US' | 'UK'
  emoji: string
  badgeLabel: string
  cardGradient: string
  borderClass: string
  badgeClass: string
  accentTextClass: string
  glowShadow: string
}

const TYPE_FALLBACK_THEMES: Record<string, ResolvedPromoTheme> = {
  regular: {
    isHoliday: false,
    emoji: '⚡',
    badgeLabel: 'Regular Load Bonus',
    cardGradient: 'from-cyan-500/20 via-primary/10 to-slate-950/90',
    borderClass: 'border-primary/45 hover:border-primary/80',
    badgeClass: 'bg-primary/20 text-primary border-primary/40',
    accentTextClass: 'text-primary',
    glowShadow: 'shadow-[0_0_24px_rgba(0,212,255,0.18)]',
  },
  first_load: {
    isHoliday: false,
    emoji: '🎉',
    badgeLabel: 'First Load Welcome Bonus',
    cardGradient: 'from-amber-500/20 via-yellow-500/10 to-slate-950/90',
    borderClass: 'border-neon-gold/50 hover:border-neon-gold/80',
    badgeClass: 'bg-neon-gold/20 text-neon-gold border-neon-gold/40',
    accentTextClass: 'text-neon-gold',
    glowShadow: 'shadow-[0_0_24px_rgba(255,215,0,0.2)]',
  },
  daily: {
    isHoliday: false,
    emoji: '🔥',
    badgeLabel: 'Daily Special Offer',
    cardGradient: 'from-orange-500/20 via-amber-500/10 to-slate-950/90',
    borderClass: 'border-orange-400/45 hover:border-orange-300/80',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    accentTextClass: 'text-orange-300',
    glowShadow: 'shadow-[0_0_24px_rgba(249,115,22,0.2)]',
  },
  weekend: {
    isHoliday: false,
    emoji: '✨',
    badgeLabel: 'Weekend Special',
    cardGradient: 'from-purple-500/25 via-fuchsia-500/15 to-slate-950/90',
    borderClass: 'border-purple-400/50 hover:border-fuchsia-300/80',
    badgeClass: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
    accentTextClass: 'text-fuchsia-300',
    glowShadow: 'shadow-[0_0_24px_rgba(168,85,247,0.22)]',
  },
  vip: {
    isHoliday: false,
    emoji: '👑',
    badgeLabel: 'VIP Exclusive',
    cardGradient: 'from-amber-500/25 via-purple-600/15 to-slate-950/90',
    borderClass: 'border-neon-gold/50 hover:border-neon-gold/80',
    badgeClass: 'bg-neon-gold/20 text-neon-gold border-neon-gold/40',
    accentTextClass: 'text-neon-gold',
    glowShadow: 'shadow-[0_0_24px_rgba(255,215,0,0.22)]',
  },
  game_specific: {
    isHoliday: false,
    emoji: '🎮',
    badgeLabel: 'Game Bonus',
    cardGradient: 'from-emerald-500/20 via-cyan-500/10 to-slate-950/90',
    borderClass: 'border-emerald-400/45 hover:border-emerald-300/80',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    accentTextClass: 'text-emerald-300',
    glowShadow: 'shadow-[0_0_24px_rgba(16,185,129,0.2)]',
  },
}

export function detectPromotionTheme(promo: Partial<Promotion> & { pin_text?: string | null }): ResolvedPromoTheme {
  const haystack = `${promo.name || ''} ${promo.pin_text || ''} ${promo.description || ''}`.toLowerCase()

  for (const preset of US_UK_HOLIDAY_PRESETS) {
    if (preset.keywords.some((kw) => haystack.includes(kw))) {
      return {
        isHoliday: true,
        holidayRegion: preset.region,
        emoji: preset.emoji,
        badgeLabel: preset.badgeLabel,
        cardGradient: preset.cardGradient,
        borderClass: preset.borderClass,
        badgeClass: preset.badgeClass,
        accentTextClass: preset.accentTextClass,
        glowShadow: preset.glowShadow,
      }
    }
  }

  return TYPE_FALLBACK_THEMES[promo.type || 'regular'] || TYPE_FALLBACK_THEMES.regular
}

/**
 * Checks if a promotion is eligible to be displayed publicly on the Hero/Promotions page.
 * Private user-specific promotions are excluded from public broadcasts.
 */
export function isPublicPromotion(promo: Promotion): boolean {
  if (!promo.is_active) return false
  if (promo.type === 'customer_specific') return false
  if (promo.applicable_customer_ids && promo.applicable_customer_ids.length > 0) return false
  return true
}

/**
 * Automatically detects if today falls within a major US/UK holiday window.
 * Used to surface a subtle festive holiday greeting alongside active offers.
 */
export function getActiveCalendarHoliday(now = new Date()): HolidayPreset | null {
  const month = now.getMonth() + 1 // 1-12
  const day = now.getDate() // 1-31

  const find = (id: string) => US_UK_HOLIDAY_PRESETS.find((h) => h.id === id) || null

  // New Year's (Dec 29 - Jan 3)
  if ((month === 12 && day >= 29) || (month === 1 && day <= 3)) return find('new_year')
  // Valentine's Day (Feb 10 - Feb 15)
  if (month === 2 && day >= 10 && day <= 15) return find('valentines')
  // St. Patrick's Day (Mar 14 - Mar 18)
  if (month === 3 && day >= 14 && day <= 18) return find('st_patricks')
  // Memorial Day (Late May: May 22 - May 31)
  if (month === 5 && day >= 22 && day <= 31) return find('memorial_day')
  // 4th of July (Jul 1 - Jul 5)
  if (month === 7 && day >= 1 && day <= 5) return find('independence_day')
  // Labor Day (Early Sep: Sep 1 - Sep 7)
  if (month === 9 && day >= 1 && day <= 7) return find('labor_day')
  // Halloween (Oct 24 - Nov 1)
  if ((month === 10 && day >= 24) || (month === 11 && day === 1)) return find('halloween')
  // Bonfire Night UK (Nov 3 - Nov 6)
  if (month === 11 && day >= 3 && day <= 6) return find('bonfire_night')
  // Thanksgiving & Black Friday window (Nov 20 - Nov 30)
  if (month === 11 && day >= 20 && day <= 26) return find('thanksgiving')
  if (month === 11 && day >= 27 && day <= 30) return find('black_friday')
  // Cyber Monday window (Dec 1 - Dec 3)
  if (month === 12 && day >= 1 && day <= 3) return find('cyber_monday')
  // Christmas (Dec 15 - Dec 25)
  if (month === 12 && day >= 15 && day <= 25) return find('christmas')
  // Boxing Day UK (Dec 26 - Dec 28)
  if (month === 12 && day >= 26 && day <= 28) return find('boxing_day')

  return null
}
