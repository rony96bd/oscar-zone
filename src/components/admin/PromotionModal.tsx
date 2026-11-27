import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Loader2, Sparkles, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { US_UK_HOLIDAY_PRESETS, type HolidayPreset } from '@/lib/holidayThemes'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  description: z.string().optional(),
  pin_text: z.string().optional(),
  type: z.enum(['regular', 'daily', 'first_load', 'weekend', 'vip', 'game_specific', 'customer_specific']),
  bonus_percentage: z.coerce.number().min(0).max(100),
  minimum_amount: z.coerce.number().min(0),
  priority: z.coerce.number().min(0),
  per_user_limit: z.number().nullable().optional(),
  start_date: z.string().optional().nullable(),
  end_date: z.string().optional().nullable(),
  is_active: z.boolean(),
})

type FormData = z.infer<typeof schema>

interface PromotionModalProps {
  isOpen: boolean
  onClose: () => void
  initialData?: any
  onSubmit: (data: any) => Promise<void>
}

function toDateInputValue(iso?: string | null): string {
  if (!iso) return ''
  try {
    return new Date(iso).toISOString().slice(0, 10)
  } catch {
    return ''
  }
}

export function PromotionModal({ isOpen, onClose, initialData, onSubmit }: PromotionModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedHolidayId, setSelectedHolidayId] = useState<string>('')

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      description: '',
      pin_text: '',
      type: 'regular',
      bonus_percentage: 0,
      minimum_amount: 0,
      priority: 0,
      per_user_limit: null,
      start_date: '',
      end_date: '',
      is_active: true,
    },
  })

  useEffect(() => {
    if (isOpen && initialData) {
      setSelectedHolidayId('')
      reset({
        name: initialData.name,
        description: initialData.description || '',
        pin_text: initialData.pin_text || '',
        type: initialData.type,
        bonus_percentage: initialData.bonus_percentage,
        minimum_amount: initialData.minimum_amount,
        priority: initialData.priority,
        per_user_limit: initialData.per_user_limit,
        start_date: toDateInputValue(initialData.start_date),
        end_date: toDateInputValue(initialData.end_date),
        is_active: initialData.is_active,
      })
    } else if (isOpen && !initialData) {
      setSelectedHolidayId('')
      reset({
        name: '',
        description: '',
        pin_text: '',
        type: 'regular',
        bonus_percentage: 0,
        minimum_amount: 0,
        priority: 0,
        per_user_limit: null,
        start_date: '',
        end_date: '',
        is_active: true,
      })
    }
  }, [isOpen, initialData, reset])

  if (!isOpen) return null

  const applyHolidayPreset = (preset: HolidayPreset) => {
    setSelectedHolidayId(preset.id)
    setValue('name', preset.defaultTitle, { shouldValidate: true })
    setValue('pin_text', preset.defaultTagline)
    setValue('description', preset.defaultDescription)
    setValue('priority', 10)
  }

  const onSubmitForm = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const payload = {
        ...data,
        pin_text: data.pin_text?.trim() || null,
        start_date: data.start_date ? new Date(`${data.start_date}T00:00:00Z`).toISOString() : null,
        end_date: data.end_date ? new Date(`${data.end_date}T23:59:59Z`).toISOString() : null,
      }
      await onSubmit(payload)
      onClose()
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-xl rounded-2xl bg-game-dark border border-border p-6 shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto no-scrollbar">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-white/10 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="mb-1 text-2xl font-bold text-white">
          {initialData ? 'Edit Promotion' : 'New Promotion'}
        </h2>
        <p className="text-xs text-muted-foreground mb-5">
          All active public promotions automatically appear in the Homepage Hero showcase with matching holiday themes.
        </p>

        {/* US / UK Holiday Quick Presets */}
        <div className="mb-5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-neon-gold flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              US / UK Holiday Presets (Optional Quick Fill)
            </span>
            {selectedHolidayId && (
              <button
                type="button"
                onClick={() => setSelectedHolidayId('')}
                className="text-[11px] text-muted-foreground hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
            {US_UK_HOLIDAY_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyHolidayPreset(preset)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all',
                  selectedHolidayId === preset.id
                    ? preset.badgeClass
                    : 'bg-black/30 border-white/10 text-muted-foreground hover:text-white hover:border-white/25'
                )}
              >
                <span>{preset.emoji}</span>
                <span>{preset.name}</span>
                <span className="text-[9px] opacity-60">({preset.region})</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">Bonus Name</label>
            <input
              {...register('name')}
              className={cn('game-input', errors.name && 'border-destructive')}
              placeholder="e.g., Black Friday Mega Bonus, Christmas Special"
            />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">Hero Tagline / Occasion Badge (Optional)</label>
            <input
              {...register('pin_text')}
              className="game-input"
              placeholder="e.g., Limited Time Black Friday Deal • On every load"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-1 block">Description (Optional)</label>
            <textarea
              {...register('description')}
              className="game-input h-20 resize-none"
              placeholder="Short description shown on the offer card..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Type (Rule)</label>
              <select {...register('type')} className="game-input">
                <option value="regular">Regular Bonus</option>
                <option value="first_load">Account First Load (Lifetime)</option>
                <option value="daily">Daily First Load (Today)</option>
                <option value="weekend">Weekend / Holiday Special</option>
                <option value="vip">VIP Only</option>
                <option value="customer_specific">Specific Users Only (Private)</option>
              </select>
              {errors.type && <p className="text-xs text-destructive mt-1">{errors.type.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Usage Limit Per User</label>
              <select {...register('per_user_limit', { setValueAs: v => v === '' ? null : Number(v) })} className="game-input">
                <option value="">Unlimited</option>
                <option value="1">Once Only (1 time)</option>
                <option value="2">2 times</option>
                <option value="3">3 times</option>
                <option value="4">4 times</option>
                <option value="5">5 times</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Bonus %</label>
              <input
                {...register('bonus_percentage')}
                type="number"
                step="0.01"
                className={cn('game-input', errors.bonus_percentage && 'border-destructive')}
              />
              {errors.bonus_percentage && <p className="text-xs text-destructive mt-1">{errors.bonus_percentage.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Min Amount ($)</label>
              <input
                {...register('minimum_amount')}
                type="number"
                step="1"
                className={cn('game-input', errors.minimum_amount && 'border-destructive')}
              />
              {errors.minimum_amount && <p className="text-xs text-destructive mt-1">{errors.minimum_amount.message}</p>}
            </div>
          </div>

          {/* Optional Holiday Schedule */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> Start Date (Optional)
              </label>
              <input
                {...register('start_date')}
                type="date"
                className="game-input"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> End Date (Optional)
              </label>
              <input
                {...register('end_date')}
                type="date"
                className="game-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-1 block">Priority (Higher runs first)</label>
              <input
                {...register('priority')}
                type="number"
                className={cn('game-input', errors.priority && 'border-destructive')}
              />
            </div>
            <div className="flex items-center pt-8">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('is_active')}
                  className="rounded border-border bg-black/50 text-neon-green focus:ring-neon-green"
                />
                <span className="text-sm text-white">Active</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-neon px-6 py-2 text-sm flex items-center gap-2"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {initialData ? 'Save Changes' : 'Create Promotion'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
