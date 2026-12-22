

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';


export default function Hero() {
const reduceMotion = useReducedMotion();


const fadeUp = {
hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
visible: {
opacity: 1,
y: 0,
transition: { duration: 0.75, ease: 'easeOut' as const },
    },
  };


return (
<section
id="hero"
className="sticky top-0 z-0 isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#080304] px-5 pb-12 pt-28 sm:px-8"
>
{/* Background image and burgundy overlay */}
<div
className="absolute inset-0 -z-20 bg-cover bg-center"
style={{
backgroundImage: "url('/assets/photos/bg-haur-90.png')",
        }}
/>


<div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#100306]/80 via-[#100306]/65 to-[#080304]" />


{/* Ambient burgundy and gold lighting */}
<div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6d0019]/20 blur-[130px]" />
<div className="pointer-events-none absolute bottom-10 right-0 -z-10 h-64 w-64 rounded-full bg-[#cca353]/[0.07] blur-[100px]" />


<div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">


{/* Availability indicator
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-9 inline-flex items-center gap-2.5 rounded-full bg-[#18090c]/60 px-4 py-2 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>


          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-emerald/90 sm:text-xs">
            Open to internship opportunities
          </span> */}
{/* </motion.div> */}


{/* Logo */}
<motion.div
initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
className="relative mb-5"
>
<div className="absolute inset-5 rounded-full bg-[#cca353]/10 blur-3xl" />


<motion.img
src="/assets/photos/logo.png"
alt="Noussaiba Elkhadar logo"
animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
transition={{
duration: 5,
repeat: Infinity,
ease: 'easeInOut',
            }}
className="relative h-auto w-36 select-none object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)] sm:w-44 md:w-48"
/>
</motion.div>


{/* Main heading */}
<motion.div
variants={fadeUp}
initial="hidden"
animate="visible"
transition={{ delay: 0.25 }}
>
<p className="mb-3 text-[10px] font-medium uppercase tracking-[0.4em] text-[#cca353]/80 sm:text-xs">
            Hello, I'm
</p>


<h1 className="font-inter text-4xl font-bold tracking-tight text-[#f1e4cc] sm:text-6xl md:text-7xl">
            Noussaiba{' '}
<span className="text-transparent bg-gradient-to-r from-[#e8d9bf] via-[#f7db90] to-[#b8864b] bg-clip-text">
              Elkhadar
</span>
</h1>
</motion.div>


{/* Professional identity */}
<motion.div
variants={fadeUp}
initial="hidden"
animate="visible"
transition={{ delay: 0.4 }}
className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
>
<span className="text-xs font-sm uppercase tracking-[0.2em] text-[#e8d9bf] sm:text-sm">
            Full-Stack Developer
</span>


<span className="text-[#cca353]">✦</span>


<span className="text-xs font-sm uppercase tracking-[0.2em] text-[#e8d9bf] sm:text-sm">
            Designer
</span>
</motion.div>


{/* Introduction */}
<motion.p
variants={fadeUp}
initial="hidden"
animate="visible"
transition={{ delay: 0.55 }}
className="mt-7 max-w-2xl text-sm font-light leading-7 text-[#e8d9bf]/70 sm:text-base sm:leading-8"
>
</motion.p>


{/* Action buttons */}
<motion.div
variants={fadeUp}
initial="hidden"
animate="visible"
transition={{ delay: 0.7 }}
className="mt-9 flex w-full flex-wrap items-center justify-center gap-3"
>
<a
href="#projects"
className="group inline-flex items-center gap-2 rounded-full border border-[#cca353]/50 bg-gradient-to-r from-[#6d0019]/90 to-[#49101c]/90 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#f7e7c1] shadow-lg shadow-[#6d0019]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#e4c47e] hover:shadow-[0_8px_30px_rgba(109,0,25,0.35)]"
>
            my work
<ArrowUpRight
size={15}
className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
/>
</a>


<a
href="public/assets/cv/ELKHADARNoussaiba.pdf"
target="_blank"
rel="noopener noreferrer"
className="inline-flex items-center gap-2 rounded-full border border-[#e8d9bf]/25 bg-white/[0.03] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.13em] text-[#e8d9bf] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#cca353]/60 hover:bg-[#cca353]/10 hover:text-[#f7db90]"
>
<Download size={14} />
            Download CV
</a>
</motion.div>


{/* Signature */}
{/* <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.9 }}
          className="mt-14 font-serif text-lg italic tracking-wide text-[#cca353]/85 sm:text-xl"
        >
          Where creativity meets code.
        </motion.p> */}
</div>


{/* Scroll indicator */}
<motion.a
href="#about"
aria-label="Scroll to About section"
animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
transition={{
duration: 2,
repeat: Infinity,
ease: 'easeInOut',
        }}
className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#e8d9bf]/45 transition-colors hover:text-[#f7db90]"
>
{/* <span className="text-[9px] uppercase tracking-[0.25em]">
          Scroll to explore
        </span> */}
<ArrowDown size={15} />
</motion.a>
</section>
  );
}

