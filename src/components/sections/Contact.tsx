

import { motion, useReducedMotion } from 'framer-motion';
import {
ArrowUpRight,
Mail,
Code2,
Link,
} from 'lucide-react';
const contacts = [
  {
label: 'EMAIL',
title: 'Let’s talk',
description: 'Have an opportunity or a project in mind? Send me an email.',
value: 'noussaibaelkhadar@gmail.com',
href: 'mailto:YOUR_EMAIL@example.com',
icon: Mail,
  },
  {
label: 'LINKEDIN',
title: 'Connect with me',
description: 'Let’s connect and keep in touch professionally.',
value: 'LinkedIn Profile',
href: 'https://www.linkedin.com/in/noussaiba-el-khadar-50b654270/',
icon: Link,
  },
  {
label: 'GITHUB',
title: 'Explore my work',
description: 'Take a look at my projects and what I have been building.',
value: 'github.com/noussel',
href: 'https://github.com/noussel',
icon: Code2,
  },
];


export function Contact() {
const shouldReduceMotion = useReducedMotion();


return (
<section
id="contact"
className="relative bg-[#080304] isolate overflow-hidden bg-[#090203] py-28 text-[#f8f3ed] md:py-36"
>
{/* Bordeaux ambient glow */}
<div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
<div className="absolute -top-48 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#a7192e]/30 blur-[100px]" />
<div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#500a14]/20 blur-[100px]" />
<div className="absolute inset-0 bg-gradient-to-b from-[#090203]/20 via-transparent to-[#050102]" />
</div>


<div className="mx-auto max-w-6xl px-6">


{/* Heading */}
<motion.div
initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.7 }}
className="mb-16 text-center"
>
<p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#cca353]">
            Get in touch
</p>


<h2 className="effect-title mb-5 text-4xl font-bold tracking-tight md:text-6xl">
            LET'S CONNECT
</h2>


{/* Internship availability */}
<p className="internship-highlight">
<span>Currently looking for an</span>{' '}
<strong>PFE Internship</strong>
<span> · 6 months · Starting January 2027</span>
</p>
</motion.div>


{/* Contact cards */}
<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
{contacts.map((contact, index) => {
const Icon = contact.icon;


return (
<motion.a
key={contact.label}
href={contact.href}
target={contact.label === 'EMAIL' ? undefined : '_blank'}
rel={contact.label === 'EMAIL' ? undefined : 'noopener noreferrer'}
initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.15 }}
transition={{
duration: 0.6,
delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
whileHover={shouldReduceMotion ? undefined : { y: -8 }}
className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:border-[#cca353]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_35px_rgba(212,175,55,0.08)]"
>
{/* Card glow */}
<div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#5a0f19]/25 blur-[80px] transition-all duration-500 group-hover:bg-[#f14e6c]/25" />


<div className="relative z-10 flex flex-1 flex-col">
<div className="mb-7 flex items-center justify-between">
<div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.05] transition-all duration-500 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:border-[#cca353]/30 group-hover:bg-[#cca353]/10">
<Icon
size={25}
className="text-[#cca353] transition-colors duration-300"
/>
</div>


<ArrowUpRight
size={10}
className="text-[#cca353]/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f0d18b]"
/>
</div>


<p className="mb-2 text-xs tracking-[0.25em] text-[#cca353]">
{contact.label}
</p>


{/* <h3 className="mb-3 text-xl font-semibold text-[#f8f3ed] transition-all duration-500 group-hover:text-[#f0d18b]">
                    {contact.title}
                  </h3> */}


{/* <p className="mb-6 text-sm leading-6 text-[#b9aaa5]">
                    {contact.description}
                  </p> */}


<span className="text-sm text-[#d5c8c1] transition-colors duration-300 group-hover:text-[#f0d18b]">
{contact.value}
</span>
</div>
</motion.a>
            );
          })}
</div>
</div>
</section>
  );
}

