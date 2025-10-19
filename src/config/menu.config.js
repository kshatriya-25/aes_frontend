import { Home, Lock, FileKey2 } from 'lucide-react';

export const MENU_SIDEBAR = [
  {
    title: 'Home',
    icon: Home, // Use the component directly
    path: '/',
    exact: true,
  },
  {
    title: 'AES Simulation',
    icon: Lock, // Professional lock icon
    path: '/aes-simulation',
  },
  {
    title: 'File Encryption',
    icon: FileKey2, // Icon representing file and key security
    path: '/file-crypto',
  },
];