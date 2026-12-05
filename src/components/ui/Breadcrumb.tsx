import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  theme?: 'light' | 'dark';
}

export function Breadcrumb({ items, theme = 'light' }: BreadcrumbProps) {
  const isDark = theme === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        <li>
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
              isDark
                ? 'text-[#6D28D9] hover:text-[#4C1D95]'
                : 'text-[#5B527A] hover:text-[#6D28D9]'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className="h-3.5 w-3.5 text-[#8B5CF6]/70"
                aria-hidden="true"
              />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`font-semibold transition-colors ${
                    isDark
                      ? 'text-[#6D28D9] hover:text-[#4C1D95]'
                      : 'text-[#5B527A] hover:text-[#6D28D9]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="font-bold text-[#4C1D95]"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
