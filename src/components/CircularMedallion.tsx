import type { CategoryIconName, MedallionTone } from '../data/categories';
import { IconResolver } from './IconResolver';

interface CircularMedallionProps {
  iconName: CategoryIconName | string;
  tone?: MedallionTone;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CircularMedallionProps['size']>, { outer: string; icon: string }> = {
  xs: { outer: 'h-7 w-7', icon: 'h-3.5 w-3.5' },
  sm: { outer: 'h-11 w-11', icon: 'h-5 w-5' },
  md: { outer: 'h-14 w-14', icon: 'h-6 w-6' },
  lg: { outer: 'h-20 w-20', icon: 'h-8 w-8' },
  xl: { outer: 'h-28 w-28 sm:h-32 sm:w-32', icon: 'h-10 w-10 sm:h-11 sm:w-11' },
};

const TONE_CLASS: Record<MedallionTone, string> = {
  lavender: 'rtb-medallion-lavender',
  bronze: 'rtb-medallion-bronze',
  rose: 'rtb-medallion-rose',
  plum: 'rtb-medallion-plum',
  gold: 'rtb-medallion-gold',
};

export function CircularMedallion({
  iconName,
  tone = 'lavender',
  size = 'md',
  className = '',
}: CircularMedallionProps) {
  const s = SIZE_CLASSES[size];
  return (
    <span
      className={`rtb-medallion inline-flex shrink-0 items-center justify-center text-white ${TONE_CLASS[tone]} ${s.outer} ${className}`}
      aria-hidden="true"
    >
      <IconResolver name={iconName} className={`relative z-10 drop-shadow-sm ${s.icon}`} strokeWidth={2} />
    </span>
  );
}
