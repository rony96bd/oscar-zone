import { Link } from 'react-router-dom'
import { Sparkles, Clock, ArrowRight, Zap } from 'lucide-react'
import type { Promotion } from '@/types'
import {
  detectPromotionTheme,
  getActiveCalendarHoliday,
  isPublicPromotion,
} from '@/lib/holidayThemes'
import { cn, formatDate } from '@/lib/utils'

interface HeroOffersShowcaseProps {
  promotions: (Promotion & { is_pinned?: boolean; pin_text?: string | null })[]
  isAuthenticated: boolean
}

export function HeroOffersShowcase({
  promotions,
  isAuthenticated,
}: HeroOffersShowcaseProps) {
  // Include ALL active public promotions (sorted: holiday specials & pinned first, then priority)
  const publicPromos = promotions
    .filter((p) => isPublicPromotion(p) && p.bonus_percentage > 0)
    .map((promo) => ({
      promo,
      theme: detectPromotionTheme(promo),
    }))
    .sort((a, b) => {
      if (a.theme.isHoliday !== b.theme.isHoliday) return a.theme.isHoliday ? -1 : 1
      if (Boolean(a.promo.is_pinned) !== Boolean(b.promo.is_pinned)) {
        return a.promo.is_pinned ? -1 : 1
      }
      return (b.promo.priority || 0) - (a.promo.priority || 0)
    })

  if (publicPromos.length === 0) return null

  const calendarHoliday = getActiveCalendarHoliday()
  const hasExplicitHolidayPromo = publicPromos.some((item) => item.theme.isHoliday)

  const claimHref = isAuthenticated ? '/load' : '/login'

  return (
    <div className="mb-8 w-full max-w-4xl mx-auto animate-fade-in">
      {/* Optional Live US/UK Calendar Holiday Ribbon when an offer is active during a holiday window */}
      {calendarHoliday && !hasExplicitHolidayPromo && (
        <div className="flex justify-center mb-3">
          <div
            className={cn(
              'inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-bold tracking-wide uppercase backdrop-blur-md',
              calendarHoliday.badgeClass
            )}
          >
            <span className="text-sm leading-none">{calendarHoliday.emoji}</span>
            <span>{calendarHoliday.badgeLabel}</span>
            <span className="opacity-70">•</span>
            <span className="opacity-90">{calendarHoliday.region}</span>
          </div>
        </div>
      )}

      {/* Single Active Offer: Sleek Spotlight Hero Card */}
      {publicPromos.length === 1 ? (
        (() => {
          const { promo, theme } = publicPromos[0]
          return (
            <Link
              to={claimHref}
              className={cn(
                'group relative block overflow-hidden rounded-2xl border bg-gradient-to-r p-4 sm:p-5 text-left transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-md max-w-2xl mx-auto',
                theme.cardGradient,
                theme.borderClass,
                theme.glowShadow
              )}
            >
              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div
                    className={cn(
                      'flex h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 items-center justify-center rounded-xl border text-2xl sm:text-3xl shadow-inner',
                      theme.badgeClass
                    )}
                  >
                    {theme.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider',
                          theme.badgeClass
                        )}
                      >
                        <Sparkles className="h-3 w-3" />
                        {theme.badgeLabel}
                      </span>
                      {theme.isHoliday && theme.holidayRegion && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/15">
                          {theme.holidayRegion} Holiday
                        </span>
                      )}
                      {promo.end_date && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-white/70">
                          <Clock className="h-3 w-3" />
                          Ends {formatDate(promo.end_date)}
                        </span>
                      )}
                    </div>
                    <h2 className="font-gaming font-bold text-white text-base sm:text-lg leading-tight truncate">
                      {promo.name}
                    </h2>
                    <p className="text-xs text-white/75 line-clamp-1 mt-0.5">
                      {promo.pin_text ||
                        promo.description ||
                        (promo.minimum_amount > 1
                          ? `Available on loads of $${promo.minimum_amount}+`
                          : 'Applied automatically on your next game load')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                  <div className="text-left sm:text-right">
                    <div
                      className={cn(
                        'text-2xl sm:text-3xl font-gaming font-extrabold leading-none',
                        theme.accentTextClass
                      )}
                    >
                      +{promo.bonus_percentage}%
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-white/70 mt-0.5">
                      Bonus Credit
                    </div>
                  </div>
                  <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          )
        })()
      ) : (
        /* Multiple Active Offers: Responsive Multi-Offer Showcase */
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-white/80">
            <Zap className="h-3.5 w-3.5 text-neon-gold" />
            <span>{publicPromos.length} Active Offers Live Now</span>
          </div>

          <div
            className={cn(
              'grid gap-3 text-left',
              publicPromos.length === 2
                ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            )}
          >
            {publicPromos.map(({ promo, theme }) => (
              <Link
                key={promo.id}
                to={claimHref}
                className={cn(
                  'group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-md flex flex-col justify-between gap-3',
                  theme.cardGradient,
                  theme.borderClass,
                  theme.glowShadow
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider',
                        theme.badgeClass
                      )}
                    >
                      <span>{theme.emoji}</span>
                      <span className="truncate max-w-[150px]">{theme.badgeLabel}</span>
                    </span>
                    <span
                      className={cn(
                        'text-lg font-gaming font-extrabold flex-shrink-0',
                        theme.accentTextClass
                      )}
                    >
                      +{promo.bonus_percentage}%
                    </span>
                  </div>

                  <h3 className="font-gaming font-bold text-white text-sm sm:text-base leading-snug line-clamp-1">
                    {promo.name}
                  </h3>
                  <p className="text-xs text-white/70 line-clamp-2 mt-1">
                    {promo.pin_text ||
                      promo.description ||
                      (promo.minimum_amount > 1
                        ? `Min load $${promo.minimum_amount}+`
                        : 'Instant bonus on your load')}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
                  <span className="text-white/65 flex items-center gap-1">
                    {promo.end_date ? (
                      <>
                        <Clock className="h-3 w-3" /> Ends {formatDate(promo.end_date)}
                      </>
                    ) : promo.minimum_amount > 1 ? (
                      `Min $${promo.minimum_amount}`
                    ) : theme.isHoliday && theme.holidayRegion ? (
                      `${theme.holidayRegion} Special`
                    ) : (
                      'Active Now'
                    )}
                  </span>
                  <span className={cn('font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform', theme.accentTextClass)}>
                    Claim <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
