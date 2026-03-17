import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="z-10"
      >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-white uppercase">
          Malinalli <span className="holographic-text">Segura</span>
        </h1>
        <p className="text-xl md:text-2xl font-mono text-[#00FFFF] tracking-widest uppercase mb-8">
          Artista y desarrolladora independiente
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-lg text-gray-400 font-light leading-relaxed italic">
            "Explorando la relación entre tecnología, percepción y comportamiento humano a través de prototipos y narrativas sensoriales."
          </p>
        </motion.div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-magenta font-bold">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-magenta to-transparent"></div>
      </motion.div>
    </section>
  );
}
