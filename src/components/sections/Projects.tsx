

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';


const projects = [
  {
title: 'Pacova',
category: 'Full Stack Development',
description:
'A multiplayer gaming platform featuring real-time gameplay, user profiles, authentication, and a complete user management system.',
technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
image: '/assets/projects/pacova.png',
github: 'https://github.com/noussel/PACOVA_web_app',
  },
  {
title: 'Inception',
category: 'System Administration',
description:
'A containerized infrastructure built with Docker, including Nginx, WordPress, and MariaDB, configured to work together in a secure environment.',
technologies: ['Docker', 'Nginx', 'WordPress', 'MariaDB', 'Linux'],
image: '/assets/projects/inception.png',
github: 'https://github.com/noussel/inception',
  },
  {
title: 'Webserv',
category: 'Backend Development',
description:
'An HTTP server developed in C++, handling client requests and implementing core web server functionality.',
technologies: ['C++', 'HTTP', 'Networking'],
image: '/assets/projects/webserv.png',
github: 'https://github.com/noussel/webserv',
  },
  {
title: 'Cub3D',
category: 'Graphics Programming',
description:
'A 3D graphical project using raycasting to create a navigable environment from a 2D map.',
technologies: ['C', 'Raycasting', 'Graphics'],
image: '/assets/projects/cub.png',
github: 'https://github.com/noussel/Cube3D',
  },
  {
title: 'Minishell',
category: 'Systems Programming',
description:
'A Unix shell implementation in C, handling command execution, pipes, redirections, and environment variables.',
technologies: ['C', 'Unix', 'Processes', 'Shell'],
image: '/assets/projects/minishell.png',
github: 'https://github.com/noussel/Minishell.git',
  },
];


export function Projects() {
const shouldReduceMotion = useReducedMotion();


return (
<section id="projects" className="relative bg-[#080304] py-24 md:py-32">
<div className="mx-auto max-w-7xl px-6">
{/* Heading */}
<motion.div
initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.6 }}
className="mb-14"
>
<p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#cca353]">
            Selected work
</p>


<h2 className="text-4xl font-inter font-bold text-[#f1e4cc] md:text-5xl">
            MY <span className="effect-title"> PROJECTS</span>
</h2>


<p className="mt-5 max-w-2xl leading-relaxed text-[#b9aaa5]">
            A selection of projects where I explore software development,
            system programming, and building useful applications.
</p>
</motion.div>


{/* Stacked scrolling projects */}
<div className="space-y-8 pb-20">
{projects.map((project, index) => (
<motion.article
key={project.title}
initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.15 }}
transition={{
duration: 0.55,
delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
whileHover={shouldReduceMotion ? undefined : { y: -5 }}
className="group sticky overflow-hidden rounded-2xl border border-[#cca353]/15 bg-[#1b0b0d]/70 backdrop-blur-md transition-colors duration-300 hover:border-[#cca353]/45"
style={{
top: `${100 + index * 14}px`,
zIndex: index + 1,
              }}
>
<div className="grid md:grid-cols-2">
{/* Project image */}
<div className="relative aspect-video overflow-hidden bg-[#100608] md:aspect-auto md:min-h-[360px]">
<img
src={project.image}
alt={`${project.title} project preview`}
className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
loading="lazy"
/>
<div className="absolute inset-0 bg-gradient-to-t from-[#16080a]/60 to-transparent" />
</div>


{/* Project information */}
<div className="flex flex-col justify-between p-6 md:p-8 lg:p-10">
<div>
<div className="mb-3 flex items-center justify-between gap-3">
<span className="text-xs uppercase tracking-[0.2em] text-[#cca353]">
{project.category}
</span>
<Code2 size={18} className="text-[#cca353]/70" />
</div>


<h3 className="mb-3 text-2xl font-semibold text-[#f1e4cc] md:text-3xl">
{project.title}
</h3>


<p className="mb-6 leading-relaxed text-[#b9aaa5]">
{project.description}
</p>
</div>


<div>
<div className="flex flex-wrap gap-2">
{project.technologies.map((technology) => (
<span
key={technology}
className="rounded-md border border-[#cca353]/15 bg-[#cca353]/5 px-3 py-1.5 text-xs text-[#d5c8c1]"
>
{technology}
</span>
                      ))}
</div>


<a
href={project.github}
target="_blank"
rel="noopener noreferrer"
className="mt-6 inline-flex items-center gap-2 text-sm text-[#cca353] transition-colors hover:text-[#f0d18b]"
>
<Code2 size={17} />
                      GitHub
<ArrowUpRight size={15} />
</a>
</div>
</div>
</div>
</motion.article>
          ))}
</div>
</div>
</section>
  );
}

