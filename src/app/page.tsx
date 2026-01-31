import Link from 'next/link';
import { LogoIcon } from '@/components/ui/icons/LogoIcon';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg-light p-4">
      <div className="flex flex-col items-center gap-10 animate-in fade-in zoom-in duration-700 slide-in-from-bottom-4">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="relative flex items-center justify-center p-6 bg-white rounded-3xl shadow-sm ring-1 ring-gray-100">
            <LogoIcon className="w-16 h-16 md:w-20 md:h-20" />
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-text-title">
              Service Name
            </h1>
            <p className="text-lg md:text-xl text-text-light font-medium">
              Simple & Smart Content Management
            </p>
          </div>
        </div>

        <Link
          href="/contents"
          className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-brand px-10 transition-all duration-300 hover:bg-brand-hover hover:scale-105 hover:shadow-xl hover:shadow-brand/20 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        >
          <span className="text-lg font-bold text-white mr-2">
            Get Started
          </span>
          <svg
            className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>

      <div className="absolute bottom-8 text-xs text-text-light opacity-60">
        Copyright © 2021 Sample
      </div>
    </div>
  );
}
