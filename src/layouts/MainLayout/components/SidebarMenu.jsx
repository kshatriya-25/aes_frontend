// src/layouts/MainLayout/components/SidebarMenu.jsx

import { useLocation, Link } from 'react-router-dom';
import { MENU_SIDEBAR } from '@/config/menu.config';
import { cn } from '@/lib/utils';
import {
    AccordionMenu,
    AccordionMenuItem,
    AccordionMenuTrigger,
    AccordionMenuContent,
} from '@/components/ui/AccordionMenu';

// This is our recursive menu rendering component
function RecursiveMenu({ items, collapsed }) {
  const { pathname } = useLocation();

  // Helper to check if a link should be considered "active"
  const isActive = (item) => {
    if (item.exact) {
      return pathname === item.path;
    }
    // For parent items, check if the current path starts with the item's path
    return item.path && pathname.startsWith(item.path);
  };

  return (
    <ul className="space-y-1">
      {items.map((item, index) => (
        <li key={index}>
          {item.children ? (
            // Renders a collapsible submenu
            <AccordionMenuItem value={item.title}>
              <AccordionMenuTrigger className={cn('w-full p-2 rounded-md hover:bg-gray-100', isActive(item) && 'font-bold')}>
                <div className="flex items-center gap-3">
                  {item.icon && <item.icon className="size-5 flex-shrink-0" />}
                  <span className={cn('transition-opacity duration-200', collapsed ? 'opacity-0' : 'opacity-100')}>
                    {item.title}
                  </span>
                </div>
              </AccordionMenuTrigger>
              <AccordionMenuContent className={cn('pl-8 transition-all', collapsed ? 'hidden' : 'block')}>
                <RecursiveMenu items={item.children} collapsed={collapsed} />
              </AccordionMenuContent>
            </AccordionMenuItem>
          ) : (
            // Renders a simple link
            <Link
              to={item.path || '#'}
              className={cn(
                'flex items-center gap-3 p-2 rounded-md hover:bg-gray-100 w-full',
                isActive(item) ? 'bg-blue-100 text-blue-600 font-bold' : 'text-gray-700'
              )}
            >
              {item.icon && <item.icon className="size-5 flex-shrink-0" />}
              <span className={cn('transition-opacity duration-200', collapsed ? 'opacity-0' : 'opacity-100')}>
                {item.title}
              </span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SidebarMenu({ collapsed }) {
  const { pathname } = useLocation();

  // Determine which accordion sections should be open by default
  const openSections = MENU_SIDEBAR
    .filter(item => item.children?.some(child => child.path && pathname.startsWith(child.path)))
    .map(item => item.title);

  return (
    <div className="flex grow shrink-0 py-4 px-3">
        <AccordionMenu type="multiple" defaultValue={openSections} className="w-full">
            <RecursiveMenu items={MENU_SIDEBAR} collapsed={collapsed} />
        </AccordionMenu>
    </div>
  );
}