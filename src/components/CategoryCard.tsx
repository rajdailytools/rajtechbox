import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolCategory } from '../data/categories';
import { CircularMedallion } from './CircularMedallion';

interface CategoryCardProps {
  category: ToolCategory & { toolCount: number };
}

/**
 * Circular 3D medallion category presentation (never rectangular blog-style rows).
 */
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="rtb-card group flex h-full w-full min-w-0 flex-col items-center rounded-3xl p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#7652C8]/40 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7652C8]"
    >
      <div className="transition-transform duration-200 group-hover:scale-105">
        <CircularMedallion iconName={category.iconName} tone={category.tone} size="xl" />
      </div>

      <h3 className="mt-4 break-words text-base font-extrabold text-[#24183B] transition-colors group-hover:text-[#7652C8] sm:text-lg dark:text-white dark:group-hover:text-[#F5D6A6]">
        {category.name}
      </h3>
      <span className="mt-1 text-xs font-bold tabular-nums text-[#A65A2E] dark:text-[#F5D6A6]">
        {category.toolCount} {category.toolCount === 1 ? 'Tool' : 'Tools'}
      </span>
      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#24183B]/70 sm:text-sm dark:text-[#F1E9FF]/70">
        {category.description}
      </p>

      <div className="mt-auto pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7652C8] transition group-hover:translate-x-0.5 dark:text-[#B99AF7]">
          <span>Explore Category</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
