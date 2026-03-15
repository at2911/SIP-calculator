import { Header } from '@/components/Header';
import { Disclaimer } from '@/components/Disclaimer';
import { InvestmentCalculator } from '@/components/InvestmentCalculator';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-white to-gray-50">
      <Header />
      
      <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <InvestmentCalculator />
      </div>

      <Disclaimer />
    </div>
  );
}
