import { useState, type MouseEvent } from 'react';

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  description: string;
}

export function ProjectCard({ title, category, image, description }: ProjectCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Effet de halo lumineux qui suit la souris sur la carte
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-2xl border border-white/10 bg-[#120304]/60 backdrop-blur-xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-[#cca353]/40 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)] group cursor-pointer"
    >
      {/* Halo dynamique suivant le curseur */}
      {isHovered && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-2xl"
          style={{
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(204,163,83,0.15), transparent 80%)`,
          }}
        />
      )}

      {/* Image du Projet avec Zoom au survol */}
      <div className="relative h-48 w-full overflow-hidden rounded-xl mb-5">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120304] via-transparent to-transparent opacity-80" />
      </div>

      {/* Métadonnées & Textes */}
      <span className="font-mono text-[10px] tracking-[0.25em] text-[#cca353] uppercase font-semibold">
        {category}
      </span>
      <h3 className="text-xl font-bold text-[#f1e4cc] mt-1 mb-2 group-hover:text-[#f7db90] transition-colors">
        {title}
      </h3>
      <p className="text-xs text-[#f8f3ed]/70 font-light leading-relaxed line-clamp-2">
        {description}
      </p>
    </div>
  );
}