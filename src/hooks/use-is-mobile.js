// src/hooks/use-is-mobile.js
import { useMediaQuery } from 'react-responsive';

export const useIsMobile = () => {
  return useMediaQuery({ query: '(max-width: 1023px)' }); // lg breakpoint
};