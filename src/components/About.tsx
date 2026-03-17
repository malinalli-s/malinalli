import { motion } from 'motion/react';

const practices = [
  "Arte electrónico",
  "Experimentación sonora",
  "Interfaces interactivas",
  "Ficción especulativa",
  "Diseño especulativo",
  "Prototipos sensoriales"
];

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 bg-[#0D0014]/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-2 h-2 bg-[#FFFF00] rounded-full animate-pulse shadow-[0_0_8px_rgba(255,255,0,0.8)]"></div>
            <h2 className="text-xs tracking-[0.4em] text-[#FF4081] uppercase font-bold">Semblanza</h2>
          </div>
          <p className="text-2xl md:text-3xl font-light leading-snug text-gray-200 mb-12">
            Malinalli Segura es artista y desarrolladora independiente radicada en Ciudad de México. Su trabajo se desarrolla a través de la experimentación con <span className="text-[#00FFFF]">electrónica</span>, <span className="text-[#00FFFF]">sonido</span> e <span className="text-[#00FFFF]">interfaces interactivas</span>.
          </p>
          <p className="text-lg text-gray-400 font-light leading-relaxed">
            Utiliza ficción especulativa y diseño especulativo para construir prototipos y narrativas sensoriales que exploran la relación entre tecnología, percepción y comportamiento humano.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-col justify-center"
        >
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#FF4081] mb-8 font-bold">Líneas de Práctica</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {practices.map((practice, index) => (
              <div 
                key={index}
                className="p-4 border border-[#FF8AFD]/10 bg-[#1A0A28]/20 rounded-lg hover:bg-[#1A0A28]/40 transition-colors"
              >
                <span className="text-sm font-mono text-gray-300 tracking-wider uppercase">{practice}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
