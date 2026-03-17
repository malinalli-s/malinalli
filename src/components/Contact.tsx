import { motion } from 'motion/react';

const contactTypes = [
  "Colaboraciones",
  "Exhibiciones",
  "Proyectos",
  "Residencias",
  "Talleres"
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-4"
        >
          Conectar_
        </motion.h2>
        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#FF4081] to-transparent mx-auto"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contactTypes.map((type, index) => (
          <motion.a
            key={index}
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group p-6 border border-[#FF8AFD]/20 rounded-lg bg-[#1A0A28]/20 hover:bg-[#FF4081]/10 hover:border-[#FF4081]/50 transition-all duration-300 flex justify-between items-center"
          >
            <span className="text-lg font-medium text-gray-300 group-hover:text-white transition-colors">{type}</span>
            <span className="text-[#00FFFF] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          </motion.a>
        ))}
      </div>
      
      <footer className="mt-40 pt-10 border-t border-[#FF8AFD]/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">
          © 2024 Malinalli Segura // CDMX
        </div>
        <div className="flex gap-8">
          <a href="https://www.instagram.com/malinalli_" target="_blank" rel="noopener noreferrer" className="text-[10px] font-mono text-gray-500 hover:text-[#00FFFF] transition-colors uppercase tracking-widest">Instagram</a>
          <a href="https://www.linkedin.com/in/malinalli-segura" target="_blank" rel="noopener noreferrer" className="text-[10px] font-mono text-gray-500 hover:text-[#00FFFF] transition-colors uppercase tracking-widest">LinkedIn</a>
          <a href="mailto:ficcion42@gmail.com" className="text-[10px] font-mono text-gray-500 hover:text-[#00FFFF] transition-colors uppercase tracking-widest">Email</a>
        </div>
        <div className="font-mono text-[10px] text-[#FF4081] tracking-tighter">
          VER. 2.5.0-ARK // SYNCED
        </div>
      </footer>
    </section>
  );
}
