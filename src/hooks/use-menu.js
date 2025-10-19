// src/hooks/use-menu.js
import { useLocation } from 'react-router-dom';
import { MENU_SIDEBAR } from '@/config/menu.config';

// Recursive function to find an item by its path
const findItem = (items, path) => {
  for (const item of items) {
    if (item.path === path) return item;
    if (item.children) {
      const found = findItem(item.children, path);
      if (found) return found;
    }
  }
  return null;
};

// Recursive function to find the path to an item (for breadcrumbs)
const findBreadcrumb = (items, path, trail = []) => {
  for (const item of items) {
    const newTrail = [...trail, item];
    if (item.path === path) return newTrail;
    if (item.children) {
      const found = findBreadcrumb(item.children, path, newTrail);
      if (found) return found;
    }
  }
  return null;
};

export function useMenu() {
  const { pathname } = useLocation();

  const getCurrentItem = () => findItem(MENU_SIDEBAR, pathname);
  const getBreadcrumb = () => findBreadcrumb(MENU_SIDEBAR, pathname) || [];
  const isActive = (path, exact = false) => {
    if (exact) return pathname === path;
    return path && path.length > 1 && pathname.startsWith(path);
  };

  return { getCurrentItem, getBreadcrumb, isActive };
}