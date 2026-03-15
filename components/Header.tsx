'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-border bg-white py-6 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary p-2">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary sm:text-3xl">
              Investment Calculator
            </h1>
            <p className="text-sm text-muted-foreground">
              Plan your financial goals with confidence
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
