// src/config/menu.config.js

// In a real app, you would import icons from a library like lucide-react,
// but for now, we'll use simple string placeholders.
const HomeIcon = () => '🏠';
const EditorIcon = () => '✍️';
const SettingsIcon = () => '⚙️';
const TwoFAIcon = () => '🛡️';
const UsersIcon = () => '👥';
const AesIcon = () => '🔒';

export const MENU_SIDEBAR = [
  {
    title: 'Home',
    icon: HomeIcon,
    path: '/',
    exact: true,
  },
{
    title: 'AES Simulation', // New menu item
    icon: AesIcon,
    path: '/aes-simulation',
  },

];