import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Code2, BookOpen, Scale, Sparkles, Globe, MessagesSquare, Flame } from 'lucide-react';

const roles = [
  "Law Student",
  "Developer",
  "Writer & Poet",
  "AI Enthusiast",
  "Student Leader",
  "Community Creator"
];

function InteractiveBackground() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
      {/* Animated blob 1 (Purple) */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full mix-blend-screen opacity-40 blur-[120px]"
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          y: y1, 
          rotate,
          background: "#2a1a4a"
        }}
      />

      {/* Animated blob 2 (Teal) */}
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full mix-blend-screen opacity-40 blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -60, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          y: y2,
          background: "#1a3a4a"
        }}
      />
      
      {/* Animated blob 3 (Brown) */}
      <motion.div
        className="absolute top-[20%] right-[15%] w-[40vw] h-[50vw] rounded-full mix-blend-screen opacity-30 blur-[150px]"
        animate={{
          scale: [1, 1.1, 1],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          y: y1,
          background: "#4a2a1a"
        }}
      />
    </div>
  );
}

function RoleCycler() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-8 overflow-hidden relative w-full flex items-center justify-center sm:justify-start">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute font-sans text-white text-xl md:text-2xl font-bold tracking-wide"
        >
          {roles[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <main className="min-h-screen font-sans text-white selection:bg-white/20 selection:text-white pb-4 relative overflow-hidden">
      <InteractiveBackground />

      {/* Side Labels */}
      <div className="fixed top-1/2 left-4 md:left-8 -translate-y-1/2 rotate-180 [writing-mode:vertical-rl] text-[9px] uppercase tracking-[0.5em] text-white/20 hidden lg:block z-50 pointer-events-none font-mono">
        VIBECODES // NERD // RESEARCHER
      </div>
      <div className="fixed top-1/2 right-4 md:right-8 -translate-y-1/2 [writing-mode:vertical-rl] text-[9px] uppercase tracking-[0.5em] text-white/20 hidden lg:block z-50 pointer-events-none font-mono">
        EST. 192X // LAGOS // THE WORLD
      </div>

      <motion.div style={{ opacity }} className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 z-50 pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.4em] font-mono font-semibold text-white/30">Scroll to explore</span>
        <motion.div
           animate={{ y: [0, 8, 0] }}
           transition={{ duration: 1.5, repeat: Infinity }}
           className="w-px h-12 bg-white/20"
        />
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex flex-col justify-center items-center text-center px-6 sm:px-12 md:px-24 max-w-7xl mx-auto pt-20 pb-32">
        <div className="max-w-4xl z-10 relative">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="text-center mb-6">
              <span className="text-[10px] uppercase tracking-[0.6em] text-white/40 block mb-6 font-mono">Say Habibi</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-tighter leading-none italic font-serif text-white mb-6">
              Adegboye Habeeb <br /><span className="not-italic font-sans font-bold">Temitope</span>
            </h1>
            
            <div className="flex justify-center mt-4 mb-12 w-full">
               <div className="flex w-64 items-center justify-center h-12">
                 <RoleCycler />
               </div>
            </div>

            <p className="text-lg text-white/60 leading-relaxed font-serif italic max-w-2xl mx-auto">
              Law Student & Student Leader by day. Experimental Developer & Poet by night. Synthesizing Geopolitics, Linguistics, and Web3 into a single digital narrative.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="relative z-10 px-6 sm:px-12 md:px-24 py-32 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center md:text-left"
        >
          <div className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4 font-mono">Archive 01</div>
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-white">Intersections.</h2>
          <p className="text-white/50 max-w-xl">Where disciplines meet, the most interesting ideas are born.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Law */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1, duration: 0.5 }}
             className="glass-panel p-6 rounded-2xl md:col-span-2 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Scale size={120} strokeWidth={1} className="text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                  <Scale className="text-white/80 w-4 h-4" />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4 font-mono">01. Jurisprudence</div>
                <h3 className="text-xl font-medium mb-2 text-white">Law & Geopolitics</h3>
                <p className="text-xs text-white/50 leading-relaxed max-w-md">
                  Analyzing the structures that govern societies. Passionate about how international law intersects with emerging borders and powers.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Tech */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2, duration: 0.5 }}
             className="glass-panel p-6 rounded-2xl relative overflow-hidden group border-t-[#1a3a4a]/50"
          >
            <div className="absolute -bottom-4 -right-4 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Code2 size={100} strokeWidth={1} className="text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                  <Code2 className="text-white/80 w-4 h-4" />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4 font-mono">02. Computation</div>
                <h3 className="text-xl font-medium mb-2 text-white">Software & AI</h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  Builder of tools. Exploring the frontier of artificial intelligence, Web3, and how we interact with machines.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Words */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3, duration: 0.5 }}
             className="glass-panel p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-10 right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen size={140} strokeWidth={1} className="text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                  <Sparkles className="text-white/80 w-4 h-4" />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4 font-mono">03. Linguistics</div>
                <h3 className="text-xl font-medium mb-2 text-white">Writer & Poet</h3>
                <p className="text-xs text-white/50 leading-relaxed">
                  Distilling complex thoughts into prose. Writing on philosophy, linguistics, and the human condition.
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Card 4: Community */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4, duration: 0.5 }}
             className="glass-panel p-6 rounded-2xl md:col-span-2 relative overflow-hidden group border-l-orange-500/30"
          >
             <div className="absolute top-1/2 -translate-y-1/2 right-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <MessagesSquare size={160} strokeWidth={1} className="text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[240px] md:flex-row md:items-end w-full">
               <div>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                    <Globe className="text-white/80 w-4 h-4" />
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4 font-mono">04. Network</div>
                  <h3 className="text-xl font-medium mb-2 text-white">Community Creator</h3>
                  <p className="text-xs text-white/50 leading-relaxed max-w-md">
                    Student leader bringing minds together. Fostering spaces for debate, collaboration, and shared learning.
                  </p>
               </div>
               <div className="mt-8 md:mt-0">
                  <button className="px-6 py-3 rounded-full bg-white/10 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white/20 transition-colors flex items-center gap-2 border border-white/10">
                    <Flame size={14} /> Get Involved
                  </button>
               </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Deep Dive Section */}
      <section className="relative z-10 px-6 sm:px-12 md:px-24 py-32 max-w-7xl mx-auto border-t border-white/10 mt-16">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row justify-between items-start gap-12"
        >
          <div className="md:w-1/3 sticky top-32">
            <div className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4 font-mono">Archive 02</div>
            <h2 className="font-serif italic text-4xl mb-6 text-white">The Nerd Life</h2>
            <p className="text-white/50 mb-8 leading-relaxed text-sm">
              When I'm not coding or studying cases, you'll find me deep down rabbit holes. I read voraciously and argue passionately.
            </p>
          </div>
          
          <div className="md:w-2/3 flex flex-col gap-4">
            {[
              { title: "Geopolitics", desc: "Understanding the invisible lines that shape our world economy and power dynamics." },
              { title: "Philosophy", desc: "Questioning the 'why' behind the 'what'. Exploring existentialism to ethics in AI." },
              { title: "Linguistics", desc: "The structure of language, how it shapes thought and communication." },
              { title: "Religions", desc: "Studying belief systems and their impact on historical and modern societies." },
              { title: "Web3", desc: "Decentralized systems, verifiable ownership, and the future of trust on the internet." }
            ].map((topic, i) => (
              <motion.div 
                key={topic.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 group hover:bg-white/10 transition-colors"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/30 w-8 shrink-0">
                  0{i + 1}.
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">{topic.title}</h4>
                  <p className="text-xs text-white/50">{topic.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="py-12 px-6 border-t border-white/10 mt-20 relative z-10">
         <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-mono text-white/30">
            <p>© {new Date().getFullYear()} Habibi (Archive).</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
         </div>
      </footer>
    </main>
  );
}
