"use client";

import { useState } from "react";
import { SparkleTrail } from "@/components/zartoon/effects";
import {
  Hero,
  IntroRow,
  Gallery,
  About,
  Services,
  Contact,
  Footer,
  Lightbox,
} from "@/components/zartoon/sections";
import type { Clip } from "@/components/zartoon/data";

export default function Home() {
  const [clip, setClip] = useState<Clip | null>(null);

  return (
    <div className="page">
      <SparkleTrail on={true} />
      <Hero motion={1} />
      <main>
        <IntroRow bio="Hi! I'm Zartoon, an animator and illustrator who loves soft colors, slice-of-life stories, and expressive characters. I'm still learning and growing, but I enjoy sharing my progress and creations here." />
        <Gallery onOpen={setClip} />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Lightbox clip={clip} onClose={() => setClip(null)} />
    </div>
  );
}
