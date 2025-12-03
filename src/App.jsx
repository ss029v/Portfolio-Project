 import React from 'react';
import { Navbar, Hero, About, Skills, Projects, Contact, Footer } from './components';

function App() {
  return (
    <div className="bg-void-900 min-h-screen relative selection:bg-scarlet-500 selection:text-white">
      
      {/* Background Grid - Fixed */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid opacity-60"></div>
      
      {/* Ambient Red Glow at top */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-scarlet-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;