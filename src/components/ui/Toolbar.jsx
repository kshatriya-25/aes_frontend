// src/components/ui/Toolbar.jsx
import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMenu } from '@/hooks/use-menu';

export function Toolbar({ children }) {
  return <div className="flex flex-wrap items-center justify-between gap-5 pb-6 border-b border-gray-200 mb-6">{children}</div>;
}

export function ToolbarActions({ children }) {
  return <div className="flex items-center gap-2.5">{children}</div>;
}

export function ToolbarBreadcrumbs() {
  const { getBreadcrumb, isActive } = useMenu();
  const items = getBreadcrumb();
  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5 text-sm font-medium">
      {items.map((item, index) => (
        <Fragment key={index}>
          <Link to={item.path || '#'} className={isActive(item.path, item.exact) ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}>
            {item.title}
          </Link>
          {index < items.length - 1 && <ChevronRight className="size-4 text-gray-400" />}
        </Fragment>
      ))}
    </div>
  );
}

export function ToolbarHeading() {
  const { getCurrentItem } = useMenu();
  const item = getCurrentItem();
  return <h1 className="text-2xl font-bold text-gray-900">{item?.title || 'Dashboard'}</h1>;
}