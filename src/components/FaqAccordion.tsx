import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#7652C8]/12 overflow-hidden rounded-3xl border border-[#7652C8]/15 bg-white shadow-[0_8px_28px_rgba(118,82,200,0.08)] dark:divide-[#B99AF7]/15 dark:border-[#B99AF7]/20 dark:bg-[#1E1433]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#FAF7FF] dark:hover:bg-[#281B40]"
            >
              <span className="text-sm font-extrabold text-[#24183B] sm:text-base dark:text-white">
                {item.question}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F1E9FF] text-[#7652C8] transition-transform duration-200 dark:bg-[#2E204A] dark:text-[#F5D6A6] ${
                  isOpen ? 'rotate-180 !bg-[#A65A2E] !text-white' : ''
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/80">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
