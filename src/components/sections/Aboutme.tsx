

import { motion, useReducedMotion } from 'framer-motion';
import {
ArrowUpRight,
Code2,
Palette,
Lightbulb,
GraduationCap,
} from 'lucide-react';


const highlights = [
  {
icon: Code2,
title: 'Engineering',
description: 'Building applications and understanding how systems work.',
  },
  {
icon: Palette,
title: 'Creative design',
description: 'Combining visual aesthetics with thoughtful user experiences.',
  },
  {
icon: Lightbulb,
title: 'Curiosity',
description: 'Exploring AI, new technologies and creative ways to build.',
  },
];


export function Intro() {
const reduceMotion = useReducedMotion();


return (
<section
id="about"
className="relative z-10 bg-[#080304] py-24 sm:py-32"
>
    <div className="pointer-events-none absolute -top-30 left-0 z-30 h-60 w-full bg-gradient-to-b from-transparent via-[#080304] to-[#080304] blur-l" />
{/* Background atmosphere */}
<div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#6d0019]/15 blur-[130px]" />


<div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:gap-20">


{/* LEFT: VISUAL */}
<motion.div
initial={{ opacity: 0, x: reduceMotion ? 0 : -35 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.8, ease: 'easeOut' }}
className="relative mx-auto w-full max-w-md"
>
{/* Decorative frame */}
<div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-[#cca353]/30 sm:-right-5 sm:-top-5" />


<div className="group relative overflow-hidden rounded-2xl border border-[#cca353]/20 bg-[#16080b] p-2 shadow-2xl shadow-black/40">
<div className="relative overflow-hidden rounded-xl">
<img
src="/assets/photos/_ (1).jpeg"
alt="Creative visual representing Noussaiba"
className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
/>


<div className="absolute inset-0 bg-gradient-to-t from-[#100306]/80 via-transparent to-[#100306]/10" />


<div className="absolute bottom-5 left-5">
{/* <span className="text-[10px] uppercase tracking-[0.3em] text-[#f7db90]">
                  Based in Morocco
</span> */}
</div>
</div>
</div>


{/* Floating label */}
<motion.div
animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
transition={{
duration: 4,
repeat: Infinity,
ease: 'easeInOut',
            }}
className="absolute -bottom-7 -left-3 flex items-center gap-3 rounded-xl border border-[#cca353]/25 bg-[#18090c]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-8"
>
<GraduationCap className="text-[#cca353]" size={22} />
<div>
<p className="text-xs font-semibold text-[#f1e4cc]">
                1337 Student
</p>
<p className="text-[10px] text-[#e8d9bf]/55">
                UM6P · Benguerir
</p>
</div>
</motion.div>
</motion.div>


{/* RIGHT: CONTENT */}
<motion.div
initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.8, delay: 0.15 }}
>
<span className="mb-4 block font-mono text-xs font-semibold tracking-[0.35em] text-[#cca353]">
            ABOUT ME
</span>


<h2 className="mb-7 text-3xl font-semibold leading-tight tracking-tight text-[#f1e4cc] sm:text-4xl lg:text-5xl">
            More than just
<span className="text-gold-sweep"> writing code.</span>
</h2>


<div className="space-y-4 text-sm font-light leading-8 text-[#e8d9bf]/75 sm:text-base">
<p>
              I'm a computer science student at{' '}
<span className="font-medium text-[#f7db90]">
                1337, UM6P Benguerir
</span>
              , passionate about building meaningful digital experiences.
</p>


<p>
              My journey has allowed me to explore software engineering
              through C and C++, while developing full-stack applications
              using modern web technologies. I enjoy understanding
              what's happening behind the interface just as much as
              creating the interface itself.
</p>


<p>
              I also have a creative side, with an interest in visual
              design and user experience. Recently, I've been expanding
              my knowledge of Python and exploring AI technologies,
              particularly LLMs and RAG.
</p>
</div>


{/* Three highlights */}
<div className="mt-9 space-y-5">
{highlights.map((item, index) => {
const Icon = item.icon;


return (
<motion.div
key={item.title}
initial={{ opacity: 0, x: reduceMotion ? 0 : 15 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
transition={{
duration: 0.5,
delay: index * 0.12,
                  }}
className="group flex gap-4"
>
<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#cca353]/20 bg-[#cca353]/[0.06] text-[#cca353] transition-all duration-300 group-hover:border-[#cca353]/50 group-hover:bg-[#cca353]/10">
<Icon size={19} />
</div>


<div>
<h3 className="mb-1 text-sm font-semibold text-[#f1e4cc]">
{item.title}
</h3>
<p className="text-xs leading-6 text-[#e8d9bf]/55 sm:text-sm">
{item.description}
</p>
</div>
</motion.div>
              );
            })}
</div>


{/* CTA */}
<div className="mt-10">
<a
href="#projects"
className="group inline-flex items-center gap-2 border-b border-[#cca353]/40 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f7db90] transition-all hover:border-[#f7db90]"
>
              Discover my journey
<ArrowUpRight
size={15}
className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
/>
</a>
</div>
</motion.div>
</div>
</section>
  );
}

