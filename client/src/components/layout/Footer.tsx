import React from 'react';
import { APP_NAME } from '@/config';

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-white py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
        <p>&copy; {year} {APP_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
};
