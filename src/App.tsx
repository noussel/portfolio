
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import Hero from './components/sections/Hero';
import { Intro } from './components/sections/Aboutme';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
// import { CustomCursor } from './components/ui/CustomCursor';




export default function App() {
return (
<div className="min-h-screen bg-[#070202] text-[#f8f3ed] selection:bg-[#cca353]/30 selection:text-[#f7db90]">
<Header />
<main>
{/* <CustomCursor /> */}
<Hero />
<Intro />
<Skills />
<Projects />
<Contact />
</main>
<Footer />
</div>
  );
}