import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="#1D4ED8" />
        <circle cx="16" cy="15" r="7.5" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M16 15L22.5 11.2" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 23.5H22" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="15" r="2" fill="#34D399" />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
        LMS Alisha Amaliah
      </span>
    </span>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Ilustrasi Pembelajaran Informatika',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-emerald-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3" />
        <span className="font-display font-semibold text-sm text-slate-800 dark:text-slate-100">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
