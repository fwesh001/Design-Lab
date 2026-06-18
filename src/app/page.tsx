import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';

export default function Home() {
  return (
    <main className="flex flex-col flex-1">
      <Hero />
      <Features />
    </main>
  );
}
