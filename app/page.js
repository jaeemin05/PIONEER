import { SessionModalProvider } from '@/components/SessionModalContext';
import './home.css';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PlaqueReveal from '@/components/PlaqueReveal';
import HeritageTeaser from '@/components/HeritageTeaser';
import Narrative from '@/components/Narrative';
import Shop from '@/components/Shop';
import Binary from '@/components/Binary';
import Destination from '@/components/Destination';
import SystemSection from '@/components/SystemSection';
import Footer from '@/components/Footer';
import SessionModal from '@/components/SessionModal';
import EventPopup from '@/components/EventPopup';

export default function Home() {
  return (
    <SessionModalProvider>
      <EventPopup />
      <Header />
      <Hero />
      <PlaqueReveal />
      <HeritageTeaser />
      <Narrative />
      <Shop />
      <Binary />
      <Destination />
      <SystemSection />
      <Footer />
      <SessionModal />
    </SessionModalProvider>
  );
}
