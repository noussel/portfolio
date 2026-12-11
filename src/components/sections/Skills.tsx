

import { motion, useReducedMotion } from 'framer-motion';
import {
Code2,
Monitor,
Server,
Database,
Wrench,
BrainCircuit,
Palette,
} from 'lucide-react';


const skillGroups = [
  {
title: 'Programming',
icon: Code2,
skills: ['C', 'C++', 'JavaScript', 'TypeScript', 'Python'],
  },
  {
title: 'Frontend',
icon: Monitor,
skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
title: 'Backend',
icon: Server,
skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
title: 'Databases',
icon: Database,
skills: ['PostgreSQL', 'MySQL', 'MariaDB'],
  },
  {
title: 'Tools & DevOps',
icon: Wrench,
skills: ['Docker', 'Linux', 'Git', 'Nginx'],
  },
  {
title: 'AI Exploration',
icon: BrainCircuit,
skills: ['LLMs', 'RAG', 'FastAPI', 'AI API Integration'],
  },
  {
title: 'Design',
icon: Palette,
skills: ['Figma', 'Photoshop', 'Illustrator', 'InDesign'],
  },
];


export function Skills() {
const shouldReduceMotion = useReducedMotion();


return (
<section id="skills" className="relative bg-[#080304] py-24 md:py-32">
<div className="mx-auto max-w-7xl px-6">
<motion.div
initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.6 }}
className="mb-14"
>
<p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#cca353]">
            What I work with
</p>


<h2 className=" text-4xl font-mono font-semibold text-[#f1e4cc] md:text-5xl">
            MY <span className="effect-title">SKILLS</span>
</h2>


<p className="mt-5 max-w-2xl leading-relaxed text-[#b9aaa5]">
            Technologies and tools I use to build applications, solve
            technical challenges, and explore new ideas.
</p>
</motion.div>


<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
{skillGroups.map((group, index) => {
const Icon = group.icon;


return (
<motion.div
key={group.title}
initial={
shouldReduceMotion ? false : { opacity: 0, y: 25 }
}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.15 }}
transition={{
duration: 0.5,
delay: shouldReduceMotion ? 0 : index * 0.07,
                }}
whileHover={shouldReduceMotion ? undefined : { y: -5 }}
className="group rounded-2xl border border-[#cca353]/15 bg-[#1b0b0d]/70 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#cca353]/45"
>
<div className="mb-6 flex items-center gap-3">
<div className="rounded-xl border border-[#cca353]/20 bg-[#cca353]/10 p-3">
<Icon size={21} className="text-[#cca353]" />
</div>


<h3 className="text-lg font-medium text-[#f8f3ed]">
{group.title}
</h3>
</div>


<div className="flex flex-wrap gap-2">
{group.skills.map((skill) => (
<span
key={skill}
className="rounded-lg border border-[#f8f3ed]/10 bg-[#f8f3ed]/5 px-3 py-2 text-sm text-[#d5c8c1] transition-colors duration-200 hover:border-[#cca353]/40 hover:text-[#f0d18b]"
>
{skill}
</span>
                  ))}
</div>
</motion.div>
            );
          })}
</div>
</div>
</section>
  );
}

