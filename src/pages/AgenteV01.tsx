import { motion } from 'motion/react';
import { ArrowLeft, Terminal, Eye, Shield, Cpu, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function AgenteV01() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const initialLogs = [
      "INITIALIZING AGENTE V-0.1...",
      "LOADING CRITICAL ARCHIVE...",
      "ESTABLISHING SECURE CONNECTION...",
      "DECRYPTING INTERFACE PROTOCOLS...",
      "SYSTEM READY."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < initialLogs.length) {
        setLogs(prev => [...prev, initialLogs[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 500);
    
    return () => clearInterval(interval);
  }, []);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-10), `> ${msg}`]);
  };

  return (
    <div className="min-h-screen bg-[#0D0014] text-[#F0F0F0] font-sans selection:bg-[#FF4081] selection:text-white overflow-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.05] bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      {/* Navigation */}
      <nav className="relative z-20 p-6 flex justify-between items-center border-b border-[#FF8AFD]/20 bg-[#0D0014]/80 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-2 text-[#FF4081] hover:text-[#FFD6F7] transition-colors group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-mono uppercase tracking-widest">Regresar al Archivo</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#00FFFF] rounded-full animate-pulse"></div>
            <span className="text-[10px] font-mono text-[#00FFFF] uppercase tracking-tighter">Status: Connected</span>
          </div>
          <div className="text-[10px] font-mono text-gray-500 uppercase">Ref: EXP_V-0.1_2024</div>
        </div>
      </nav>

      <main className="relative z-10 p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12">
        {/* Left Column: Technical Specs & Logs */}
        <div className="lg:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 border border-[#FF8AFD]/20 bg-[#1A0A28]/40 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <Terminal size={18} className="text-[#FF4081]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF4081]">Consola de Sistema</h2>
            </div>
            <div className="font-mono text-[10px] space-y-2 h-48 overflow-y-auto scrollbar-hide">
              {logs.map((log, i) => (
                <div key={i} className={log?.startsWith('>') ? "text-[#00FFFF]" : "text-gray-400"}>
                  {log}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 border border-[#FF8AFD]/20 bg-[#1A0A28]/40 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <Activity size={18} className="text-[#FFFF00]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFFF00]">Métricas de Vigilancia</h2>
            </div>
            <div className="space-y-4">
              {[
                { label: "Agencia Digital", val: 84 },
                { label: "Vigilancia Algorítmica", val: 92 },
                { label: "Interfaz H-M", val: 76 }
              ].map((stat, i) => (
                <div key={stat.label}>
                  <div className="flex justify-between text-[10px] uppercase mb-1">
                    <span className="text-gray-400">{stat.label}</span>
                    <span className="text-[#00FFFF]">{stat.val}%</span>
                  </div>
                  <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.val}%` }}
                      transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
                      className="h-full bg-gradient-to-r from-[#FF4081] to-[#00FFFF]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Center Column: Main Visual Artifact */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square relative rounded-lg border border-[#FF8AFD]/30 bg-[#1A0A28]/20 overflow-hidden group"
          >
            {/* Simulated Scanning Effect */}
            {isScanning && (
              <motion.div 
                initial={{ top: 0 }}
                animate={{ top: '100%' }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-[#00FFFF] shadow-[0_0_15px_#00FFFF] z-20"
              />
            )}
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 h-64">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-[#FF4081]/30 rounded-full"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 border border-[#00FFFF]/20 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Eye size={80} className={`text-white transition-all duration-500 ${isScanning ? 'text-[#00FFFF] scale-110' : 'opacity-40'}`} />
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <div className="font-mono text-[10px] text-[#FF4081]">
                OBJECT_ID: V-0.1_ALPHA<br/>
                LOC: CDMX_NODE_01
              </div>
              <button 
                onClick={() => {
                  setIsScanning(!isScanning);
                  addLog(isScanning ? "SCANNING HALTED." : "INITIATING DEEP SCAN...");
                }}
                className="px-4 py-2 border border-[#00FFFF] text-[#00FFFF] text-[10px] uppercase tracking-widest hover:bg-[#00FFFF] hover:text-black transition-all"
              >
                {isScanning ? "Detener Escaneo" : "Iniciar Escaneo"}
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <h1 className="text-4xl font-bold uppercase tracking-tighter italic">Agente V-0.1</h1>
            <p className="text-gray-400 font-light leading-relaxed">
              Un artefacto de archivo crítico que explora la agencia digital a través de la interfaz hombre-máquina y la vigilancia algorítmica. Este prototipo funciona como un espejo de las estructuras de control invisible que operan en el tejido digital contemporáneo.
            </p>
          </motion.div>
        </div>

        {/* Right Column: Narrative & Details */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 border border-[#FF8AFD]/20 bg-[#1A0A28]/40 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <Shield size={18} className="text-[#00FFFF]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00FFFF]">Protocolos</h2>
            </div>
            <ul className="space-y-4 text-[10px] font-mono text-gray-400">
              <li className="flex gap-2">
                <span className="text-[#FF4081]">[01]</span>
                <span>Interrupción de flujos de datos normativos.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#FF4081]">[02]</span>
                <span>Visualización de sesgos algorítmicos.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#FF4081]">[03]</span>
                <span>Reclamación de la agencia sensorial.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 border border-[#FF8AFD]/20 bg-[#1A0A28]/40 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <Cpu size={18} className="text-magenta" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-magenta">Hardware / Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {["OpenCV", "TensorFlow", "Arduino", "React", "Three.js", "WebSockets"].map(tech => (
                <span key={tech} className="px-2 py-1 bg-[#0D0014] border border-[#FF8AFD]/10 text-[9px] font-mono text-gray-500 uppercase">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer Detail */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 border-t border-[#FF8AFD]/10 bg-[#0D0014]/80 backdrop-blur-md flex justify-between items-center z-20">
        <div className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">
          Malinalli Segura // Archive V.01 // CDMX
        </div>
        <div className="flex gap-4">
          <div className="w-1 h-1 bg-[#00FFFF]"></div>
          <div className="w-1 h-1 bg-[#FF4081]"></div>
          <div className="w-1 h-1 bg-[#FFFF00]"></div>
        </div>
      </footer>
    </div>
  );
}
