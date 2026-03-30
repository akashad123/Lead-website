import { lazy, Suspense } from 'react';
import { ReactLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import ScrollHero from './components/ScrollHero';

// Lazy load below-fold sections for performance
const Features = lazy(() => import('./components/Features'));
const Stats = lazy(() => import('./components/Stats'));
const WhyChoose = lazy(() => import('./components/WhyChoose'));
const OurImpact = lazy(() => import('./components/OurImpact'));
const Programs = lazy(() => import('./components/Programs'));
const Placements = lazy(() => import('./components/Placements'));
const Founder = lazy(() => import('./components/Founder'));
const CampusUpdates = lazy(() => import('./components/CampusUpdates'));
const Sports = lazy(() => import('./components/Sports'));
const Hostel = lazy(() => import('./components/Hostel'));
const Footer = lazy(() => import('./components/Footer'));

function SectionLoader() {
  return (
    <div className="h-32 flex items-center justify-center">
      <div className="w-6 h-6 rounded-full border-2 border-gold border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      <div className="min-h-screen bg-white">
        <Navbar />

        <ScrollHero />

        <Suspense fallback={<SectionLoader />}>
          <Features />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Stats />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <WhyChoose />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <OurImpact />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Programs />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Placements />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Sports />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <CampusUpdates />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Hostel />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Founder />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Footer />
        </Suspense>
      </div>
    </ReactLenis>
  );
}
