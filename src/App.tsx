import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { Services } from "./components/Services";
import { Studio } from "./components/Studio";
import { Process } from "./components/Process";
import { Principles } from "./components/Principles";
import { Contact } from "./components/Contact";
import { Pricing } from "./components/Pricing";

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <div className="relative">
      <AnimatePresence>
        {!ready && <Preloader key="preloader" onDone={() => setReady(true)} />}
      </AnimatePresence>

      <Cursor />
      <Nav />
      <div className="noise-overlay" aria-hidden />

      {ready && (
        <main>
          <Hero />
          <Work />
          <Services />
          <Studio />
          <Process />
          <Pricing />
          <Principles />
          <Contact />
        </main>
      )}
    </div>
  );
}
