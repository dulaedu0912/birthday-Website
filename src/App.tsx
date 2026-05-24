import { useEffect, useState } from 'react';
import PetalCanvas from './components/PetalCanvas';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import FlowerGarden from './components/FlowerGarden';
import MemoriesSection from './components/MemoriesSection';
import LoveLetter from './components/LoveLetter';
import FinalSection from './components/FinalSection';
import LoadingScreen from './components/LoadingScreen';
import SectionDivider from './components/SectionDivider';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading */}
      <LoadingScreen visible={loading} />

      {/* Fixed petal canvas — spans entire page */}
      <PetalCanvas />

      {/* Navigation */}
      <NavBar />

      {/* Main content */}
      <main>
        <HeroSection />
        <SectionDivider emoji="🌹" />
        <MemoriesSection />
        <SectionDivider emoji="📸" />
        <FlowerGarden />
        <SectionDivider emoji="💕" />
        <LoveLetter />
        <SectionDivider emoji="✨" />
        <FinalSection />
      </main>
    </>
  );
}
