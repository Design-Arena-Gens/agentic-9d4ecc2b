import Hero from '@/components/hero';
import VisionSection from '@/components/vision-section';
import InitiativesSection from '@/components/initiatives-section';
import EventsSection from '@/components/events-section';
import JoinSection from '@/components/join-section';

export default function Page() {
  return (
    <>
      <Hero />
      <VisionSection />
      <InitiativesSection />
      <EventsSection />
      <JoinSection />
    </>
  );
}
