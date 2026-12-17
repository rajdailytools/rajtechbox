import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolCategory } from '../data/categories';
import { IconResolver } from './IconResolver';

interface CategoryCardProps {
  category: ToolCategory & { toolCount: number };
}

export function CategoryCard({ category }: CategoryCardProps) {
  const iconTone =
    category.accentColor === 'cyan'
      ? 'bg-cyan-50 text-[#06B6D4] group-hover:bg-[#06B6D4] group-hover:text-white dark:bg-cyan-950/50 dark:text-cyan-400'
      : category.accentColor === 'violet'
        ? 'bg-violet-50 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white dark:bg-violet-950/50 dark:text-violet-400'
        : 'bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#13294B] dark:text-[#06B6D4]';

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex h-full w-full min-w-0 flex-col rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1E38] dark:hover:border-[#06B6D4]/50"
    >
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${iconTone}`}
        >
          <IconResolver name={category.iconName} className="h-5 w-5" />
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
          {category.toolCount} {category.toolCount === 1 ? 'Tool' : 'Tools'}
        </span>
      </div>

      <h3 className="mt-4 break-words text-base font-bold tracking-tight text-[#172554] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#06B6D4]">
        {category.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {category.description}
      </p>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-sm font-semibold text-[#2563EB] dark:border-slate-800 dark:text-[#06B6D4]">
          <span>
            Browse {category.toolCount} {category.toolCount === 1 ? 'Tool' : 'Tools'}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
