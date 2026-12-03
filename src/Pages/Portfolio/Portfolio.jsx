import { Hero } from './Hero/Hero';
import { Services } from './Services/Services';
import { SectionDividerPattern } from '@/components/ui/SectionDivederPattern';
import { AnimatedCarousel } from '../../components/AnimatedCarousel/AnimatedCarousel';
import { Skills } from './Skill Section/Skills';

export const Portfolio = () => {
  return (
    <>
      <Hero />

      <SectionDividerPattern />
      <Services />
      <SectionDividerPattern />
      <AnimatedCarousel />
      <SectionDividerPattern />
      <Skills />
    </>
  );
};
