import { useCallback, useState } from 'react';
import { ChatAssistantWidget } from './components/ChatAssistantWidget';
import { EducationSection } from './components/EducationSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { RenewableSection } from './components/RenewableSection';
import {
  SavingsCalculatorSection,
  type CalculatorState,
} from './components/SavingsCalculatorSection';
import type { EcoProduct } from './data/ecoData';

const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  monthlyBill: 1200000,
  ledCount: 10,
  useSmartPlug: true,
  useSolarPanel: false,
};

export default function App() {
  const [calculatorState, setCalculatorState] = useState<CalculatorState>(
    DEFAULT_CALCULATOR_STATE,
  );

  const handleNavigate = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSimulateProduct = useCallback(
    (preset: EcoProduct['calculatorPreset']) => {
      setCalculatorState((prev) => {
        switch (preset) {
          case 'led':
            return { ...prev, ledCount: Math.max(prev.ledCount, 14) };
          case 'smartPlug':
            return { ...prev, useSmartPlug: true };
          case 'solar':
            return { ...prev, useSolarPanel: true };
          case 'thermostat':
            return { ...prev, useSmartPlug: true, monthlyBill: Math.max(prev.monthlyBill, 1500000) };
        }
      });
      handleNavigate('kalkulator');
    },
    [handleNavigate],
  );

  const handleResetCalculator = useCallback(() => {
    setCalculatorState(DEFAULT_CALCULATOR_STATE);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <EducationSection />
        <RenewableSection />
        <ProductCatalogSection onSimulateProduct={handleSimulateProduct} />
        <SavingsCalculatorSection
          state={calculatorState}
          onChange={setCalculatorState}
          onReset={handleResetCalculator}
        />
      </main>

      <FooterSection onNavigate={handleNavigate} />
      <ChatAssistantWidget />
    </div>
  );
}
