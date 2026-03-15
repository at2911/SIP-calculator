'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';

export function Disclaimer() {
  return (
    <footer className="border-t border-border bg-muted py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-secondary" />
          <div className="text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">Disclaimer</p>
            <p>
              This calculator is for educational purposes only and should not be considered as financial advice. 
              The results are estimates based on assumptions about inflation rates and expected returns. 
              Actual results may vary. Please consult with a qualified financial advisor before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
