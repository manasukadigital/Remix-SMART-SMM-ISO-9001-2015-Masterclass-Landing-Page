/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Section1Hero } from "./components/Section1Hero";
import { Section2Benefits } from "./components/Section2Benefits";
import { Section3Product } from "./components/Section3Product";
import { Section4Curriculum } from "./components/Section4Curriculum";
import { Section5PainPoints } from "./components/Section5PainPoints";
import { Section6Offer } from "./components/Section6Offer";
import { Section8FAQ } from "./components/Section8FAQ";
import { SectionModernIdentity } from "./components/SectionModernIdentity";
import { Section10Comparison } from "./components/Section10Comparison";
import { Section12FinalOffer } from "./components/Section12FinalOffer";
import { Section13WhyThisExists } from "./components/Section13WhyThisExists";

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-amber-500/30 selection:text-amber-900 font-sans">
      <Section1Hero />
      <Section5PainPoints />
      <Section10Comparison />
      <Section2Benefits />
      <Section3Product />
      <Section4Curriculum />
      <SectionModernIdentity />
      <Section13WhyThisExists />
      <Section6Offer />
      <Section8FAQ />
      <Section12FinalOffer />
    </main>
  );
}
