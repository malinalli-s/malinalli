import { motion } from 'motion/react';

const projects = [
  {
    title: "Agente V. -1",
    description: "Artefacto de archivo crítico que explora la agencia digital y la vigilancia algorítmica.",
    id: "01"
  },
  {
    title: "Prototipos sensoriales",
    description: "Dispositivos diseñados para ampliar la percepción háptica y biológica.",
    id: "02"
  },
  {
    title: "Interfaces interactivas",
    description: "Diseño de puntos de contacto entre lo humano y lo digital a través de sensores.",
    id: "03"
  },
  {
    title: "Instalaciones electrónicas",
    description: "Sistemas dinámicos y circuitos como medios expresivos autónomos.",
    id: "04"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6 max-w-7xl mx-auto">
      <div className="flex items-center space-x-4 mb-16">
        <div className="w-2 h-2 bg-[#00FFFF] rounded-full animate-pulse shadow-[0_0_8px_rgba(0,255,255,0.8)]"></div>
        <h2 className="text-xs tracking-[0.4em] text-[#FF4081] uppercase font-bold">Proyectos Seleccionados</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="group relative p-8 rounded-lg bg-[#1A0A28]/40 border border-[#FF8AFD]/20 hover:border-[#FFD6F7]/60 transition-all duration-500 overflow-hidden h-full"
          >
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-[#FF4081] opacity-40 group-hover:opacity-100 transition-opacity">
              ID_{project.id}
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-[#00FFFF] transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-400 font-light leading-relaxed mb-6">
              {project.description}
            </p>
            
            <div className="flex space-x-2">
              <div className="h-1 w-12 bg-[#00FFFF] group-hover:w-24 transition-all duration-500"></div>
              <div className="h-1 w-4 bg-[#FF4081]"></div>
            </div>
            
            {/* Holographic accent on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6EC7]/5 via-transparent to-[#78FFD6]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
