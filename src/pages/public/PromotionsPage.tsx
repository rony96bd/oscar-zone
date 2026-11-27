import { useQuery } from '@tanstack/react-query'
import { fetchActivePromotions } from '@/services/promotions'
import { Star, Clock, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn, formatDate } from '@/lib/utils'
import { useAuthStore } from '@/stores/authStore'
import { detectPromotionTheme, isPublicPromotion } from '@/lib/holidayThemes'

export default function PromotionsPage() {
  const { isAuthenticated } = useAuthStore()
  const { data: promotions = [], isLoading } = useQuery({
    queryKey: ['promotions', 'active'],
    queryFn: fetchActivePromotions,
  })

  const publicPromotions = promotions.filter(
    (p) => isPublicPromotion(p) && p.bonus_percentage > 0
  )

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-gaming font-bold text-gradient-white mb-2">Promotions &amp; Bonuses</h1>
        <p className="text-muted-foreground">Maximize your loads with our current regular &amp; holiday offers</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 skeleton rounded-xl" />
          ))}
        </div>
      ) : publicPromotions.length === 0 ? (
        <div className="text-center py-16">
          <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No active promotions right now. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publicPromotions.map((promo: any) => {
            const theme = detectPromotionTheme(promo)
            return (
              <div
                key={promo.id}
                className={cn(
                  'relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 transition-all',
                  theme.cardGradient,
                  theme.borderClass,
                  theme.glowShadow
                )}
              >
                <div className="relative">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          'flex h-11 w-11 items-center justify-center rounded-xl border text-xl',
                          theme.badgeClass
                        )}
                      >
                        {theme.emoji}
                      </div>
                      <div className="flex flex-col gap-1">
                        <span
                          className={cn(
                            'inline-flex w-fit items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider',
                            theme.badgeClass
                          )}
                        >
                          {theme.badgeLabel}
                        </span>
                        {theme.isHoliday && theme.holidayRegion && (
                          <span className="text-[10px] text-white/70 font-medium">
                            {theme.holidayRegion} Holiday Offer
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="badge-completed">Active</span>
                  </div>

                  <h3 className="font-gaming font-bold text-white text-lg mb-1">{promo.name}</h3>
                  {(promo.pin_text || promo.description) && (
                    <p className="text-sm text-white/75 mb-4">{promo.description || promo.pin_text}</p>
                  )}

                  <div className="flex items-center gap-6 mb-4">
                    <div>
                      <div className={cn('text-3xl font-gaming font-bold', theme.accentTextClass)}>
                        +{promo.bonus_percentage}%
                      </div>
                      <div className="text-xs text-muted-foreground">Bonus</div>
                    </div>
                    {promo.minimum_amount > 0 && (
                      <div>
                        <div className="text-lg font-bold text-foreground">${promo.minimum_amount}+</div>
                        <div className="text-xs text-muted-foreground">Min. Load</div>
                      </div>
                    )}
                  </div>

                  {promo.end_date && (
                    <div className="flex items-center gap-1.5 text-xs text-white/70 mb-2">
                      <Clock className="h-3.5 w-3.5" />
                      Ends {formatDate(promo.end_date)}
                    </div>
                  )}

                  <Link
                    to={isAuthenticated ? '/load' : '/login'}
                    className="btn-neon w-full mt-4 py-2.5 text-sm"
                  >
                    <Zap className="h-4 w-4" /> Claim Now
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
