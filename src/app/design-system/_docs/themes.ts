'use client';

import { createContext } from 'react';

/** Each theme is only the class that sets its tokens. */
export const THEMES = [
  { name: 'Default', className: '' },
  { name: 'Portfolio', className: 'portfolio' },
  { name: 'Dashboard', className: 'dashboard' },
  { name: 'Restaurant', className: 'restaurant' },
];

/** The class of the theme being shown. */
export const ThemeContext = createContext('');
