'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Play, Pause, Music, Mic2, Star, Sparkles, ChevronDown } from 'lucide-react';
import Image from 'next/image';

// --- CONFIGURAÇÃO ---
const CONFIG = {
  musica: '/music.mp3', 
  layout: {
    maxWidth: '430px',
    transitionDuration: 5000, // Tempo de cada slide em ms
  },
  media: [
    { type: 'video', src: '/1.mp4', caption: "Nossa jornada em movimento." },
    { type: 'image', src: '/2.jpeg', caption: "Cada sorriso seu é um verso." },
    { type: 'image', src: '/3.jpeg', caption: "Onde meu coração encontrou abrigo." },
    { type: 'video', src: '/11.mp4', caption: "Momentos que perdem o fôlego." },
    { type: 'image', src: '/4.jpeg', caption: "Você é minha melhor escolha." },
    { type: 'image', src: '/5.jpeg', caption: "O brilho nos meus olhos tem seu nome." },
    { type: 'video', src: '/13.mp4', caption: "Nossa sintonia é de outro mundo." },
    { type: 'image', src: '/6.jpeg', caption: "Simplesmente nós." },
    { type: 'image', src: '/7.jpeg', caption: "O refrão da minha vida." },
    { type: 'video', src: '/15.mp4', caption: "Deus escreveu nossa história." },
    { type: 'image', src: '/8.jpeg', caption: "Paz que transborda." },
    { type: 'image', src: '/9.jpeg', caption: "Eternidade ao seu lado." },
    { type: 'video', src: '/16.mp4', caption: "Onde o amor faz morada." },
    { type: 'image', src: '/10.jpeg', caption: "Prometo te amar em cada sol." },
    { type: 'image', src: '/12.jpeg', caption: "Minha canção favorita." },
    { type: 'image', src: '/14.jpeg', caption: "Para todo o sempre." },
  ].map((item, i) => ({ ...item, id: i })),
  mensagens: [
    "Você chegou como uma canção que Deus escreveu para mim.",
    "Em meio ao barulho do mundo, seu amor virou minha paz.",
    "Cada lembrança nossa tem som de eternidade.",
    "Você é o refrão mais bonito da minha história.",
    "Eu te amo, hoje e em todos os próximos capítulos."
  ],
  timeline: [
    { title: "O Primeiro Acorde", date: "O início de tudo", description: "Onde nossa melodia começou a soar." },
    { title: "Sintonia Perfeita", date: "O amadurecer", description: "Quando percebi que era você, sempre foi você." },
    { title: "Eternidade Juntos", date: "Nosso amanhã", description: "Uma canção que nunca terá um fim." }
  ]
};

// --- COMPONENTES AUXILIARES ---

const AnimatedBackground = () => (
  <div className="fixed inset-0 z-0 bg-[#050202] overflow-hidden">
    {/* Luzes de Palco dinâmicas */}
    <motion.div 
      animate={{ opacity: [0.1, 0.25, 0.1], scale: [1, 1.2, 1] }} 
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-[20%] -left-[10%] w-[120%] h-[120%] bg-wine-950/40 blur-[130px] rounded-full"
    />
    <motion.div 
      animate={{ opacity: [0.1, 0.2, 0.1], scale: [1.2, 1, 1.2] }} 
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute -bottom-[20%] -right-[10%] w-[100%] h-[100%] bg-blue-950/30 blur-[130px] rounded-full"
    />
    {/* Linhas de Guitarra Sutis */}
    <div className="absolute inset-0 opacity-[0.03] space-y-[15vh] py-[10vh] pointer-events-none">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="w-full h-px bg-white" />
      ))}
    </div>
  </div>
);

const ParticleFlow = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; s: number; d: number; l: number }[]>([]);

  useEffect(() => {
    const p = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      s: 1 + Math.random() * 3,
      d: 5 + Math.random() * 15,
      l: Math.random() * 5
    }));
    requestAnimationFrame(() => setParticles(p));
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[1]">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-gold-500/20 rounded-full"
          style={{ width: p.s, height: p.s, top: `${p.y}%`, left: `${p.x}%`, boxShadow: '0 0 8px rgba(245, 158, 11, 0.3)' }}
          animate={{ y: [0, -100], opacity: [0, 0.8, 0] }}
          transition={{ duration: p.d, repeat: Infinity, delay: p.l, ease: "linear" }}
        />
      ))}
    </div>
  );
};

const CinematicSlideshow = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CONFIG.media.length);
    }, CONFIG.layout.transitionDuration);
    return () => clearInterval(timer);
  }, []);

  const current = CONFIG.media[index];

  return (
    <div className="relative w-full aspect-[9/16] rounded-[2.5rem] overflow-hidden glass-dark gold-glow border border-white/10 shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.95, filter: 'blur(5px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {current.type === 'video' ? (
            <video
              src={current.src}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
              onCanPlay={(e) => (e.currentTarget as HTMLVideoElement).play()}
            />
          ) : (
            <motion.div 
              animate={{ scale: [1, 1.1] }}
              transition={{ duration: CONFIG.layout.transitionDuration / 1000, ease: "linear" }}
              className="w-full h-full relative"
            >
              <Image 
                src={current.src} 
                alt="Memória" 
                fill 
                className="object-cover" 
                priority
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          
          {/* Light Flash Effect between transitions */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2 }}
            className="absolute inset-0 bg-white mix-blend-overlay pointer-events-none"
          />

          {/* Caption */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-8 right-8 text-center"
          >
            <p className="text-xl font-serif italic text-gold-400 text-glow">
              &ldquo;{current.caption}&rdquo;
            </p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Dots */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {CONFIG.media.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
};

const TimelineItem = ({ item, index }: { item: typeof CONFIG.timeline[0], index: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.2 }}
    className="relative pl-8 pb-12 border-l border-gold-500/20 last:border-0"
  >
    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-gold-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
    <div className="space-y-1">
      <span className="text-[10px] uppercase font-bold tracking-widest text-gold-500/60">{item.date}</span>
      <h4 className="text-xl font-serif italic text-white/90">{item.title}</h4>
      <p className="text-sm font-light text-white/50 leading-relaxed">{item.description}</p>
    </div>
  </motion.div>
);

const Equalizer = ({ isPlaying }: { isPlaying: boolean }) => (
  <div className="flex items-end gap-[2px] h-3">
    {[1, 2, 3, 4].map(i => (
      <motion.div
        key={i}
        className="w-[3px] bg-gold-500 rounded-full"
        animate={isPlaying ? { height: ["20%", "100%", "40%", "100%", "20%"] } : { height: "20%" }}
        transition={{ duration: 0.6 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
      />
    ))}
  </div>
);

// --- PÁGINA PRINCIPAL ---

export default function MobileFirstSurprise() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play().catch(e => console.log(e));
      setIsPlaying(!isPlaying);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.log(e));
      }
    }, 400);
  };

  return (
    <main className="relative min-h-screen bg-[#050202] text-white font-sans selection:bg-gold-500/30">
      <AnimatedBackground />
      <ParticleFlow />
      <audio ref={audioRef} loop src={CONFIG.musica} />

      {/* Main Container - App Perspective */}
      <div className="relative z-10 w-full max-w-[430px] mx-auto min-h-screen bg-black/20 backdrop-blur-sm shadow-2xl overflow-hidden ring-1 ring-white/5">
        
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* TELA INICIAL */
            <motion.section
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col items-center justify-center min-h-screen px-8 text-center"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-8"
              >
                <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-gold-500/10 border border-gold-500/30 animate-pulse">
                  <Star className="text-gold-400 fill-gold-400" size={24} />
                </div>
                <h1 className="text-5xl font-serif italic leading-[1.1] text-white text-glow">
                  Preparei uma surpresa para você...
                </h1>
                <p className="text-lg font-light text-white/50 px-4">
                  Um pequeno fragmento de amor, música e memórias eternas.
                </p>
                
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpen}
                  className="w-full py-6 bg-gold-500 text-black rounded-full text-xl font-bold gold-glow flex items-center justify-center gap-3 transition-all relative overflow-hidden"
                  id="btn-open-mobile"
                >
                  Abrir nossa canção <Heart className="fill-black" size={20} />
                </motion.button>
              </motion.div>
            </motion.section>
          ) : (
            /* SEÇÃO PRINCIPAL SCROLLABLE */
            <motion.section
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative w-full h-screen overflow-y-auto overflow-x-hidden scroll-smooth pb-40"
              ref={scrollRef}
            >
              {/* Hero Stage */}
              <div className="min-h-screen flex flex-col items-center justify-center px-8 text-center pt-20">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1 }}
                  className="mb-8"
                >
                  <Sparkles className="text-gold-400 mx-auto mb-4" />
                  <h2 className="text-4xl md:text-5xl font-serif italic leading-snug text-glow">
                    Nossa história é o meu refrão favorito.
                  </h2>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="flex flex-col items-center gap-2 mt-[10vh] text-gold-500/50"
                >
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Deslize para ver nossas memórias</span>
                  <motion.div 
                    animate={{ y: [0, 5, 0] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </motion.div>
              </div>

              {/* Filme de Memórias (Slideshow) */}
              <div className="px-8 space-y-6">
                <div className="space-y-1 mb-8">
                  <h3 className="text-2xl font-serif italic text-gold-400 pl-2">Memórias Vivas</h3>
                  <p className="text-[10px] uppercase tracking-widest text-white/30 pl-2">Um pequeno filme do nosso amor</p>
                </div>
                <CinematicSlideshow />
              </div>

              {/* Timeline */}
              <div className="px-10 mt-32 space-y-10">
                <h3 className="text-2xl font-serif italic text-white/90 border-l-2 border-gold-500/40 pl-4">Nossa Partitura</h3>
                <div className="space-y-4">
                  {CONFIG.timeline.map((item, i) => (
                    <TimelineItem key={i} item={item} index={i} />
                  ))}
                </div>
              </div>

              {/* Mensagens Poéticas */}
              <div className="px-10 py-32 space-y-24">
                {CONFIG.mensagens.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2 }}
                    className="relative text-center"
                  >
                    <p className="text-3xl font-serif italic font-light text-white/90 leading-relaxed text-glow">
                      &ldquo;{msg}&rdquo;
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Grand Finale */}
              <div className="px-8 mt-20">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-12 rounded-[3rem] glass-dark text-center space-y-10 border border-white/10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
                  <Mic2 className="mx-auto text-gold-400 mb-2 opacity-50" size={32} />
                  
                  <h2 className="text-3xl font-serif italic leading-snug text-white">
                    No palco da minha vida, você é a canção que eu nunca quero parar de ouvir.
                  </h2>
                  <p className="text-white/50 text-sm font-light italic">
                    Eu escolheria você em todas as versões da minha história.
                  </p>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-5 bg-white text-black rounded-full font-bold shadow-2xl flex items-center justify-center gap-3"
                    id="btn-final-mobile"
                  >
                    Eu te amo <Heart className="fill-pink-600 text-pink-600" size={20} />
                  </motion.button>
                </motion.div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Floating Player fixo */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="fixed bottom-0 left-0 right-0 z-[100] px-4 pb-6 select-none pointer-events-none"
            >
              <div className="max-w-[430px] mx-auto w-full pointer-events-auto">
                <div className="glass-dark p-3 rounded-full flex items-center justify-between shadow-2xl border border-white/10 ring-1 ring-gold-500/20">
                  <div className="flex items-center gap-3 pl-2">
                    <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                      <Music className="text-gold-500" size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gold-500/70">Playing Now</p>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-serif italic text-white/90">Nossa Melodia</p>
                        <Equalizer isPlaying={isPlaying} />
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={toggleMusic}
                    className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-black shadow-lg shadow-gold-500/30 active:scale-90 transition-transform"
                    id="btn-player-mobile"
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sombras e Texturas Atmosféricas */}
      <div className="fixed inset-0 pointer-events-none z-[11] shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] opacity-40" />
    </main>
  );
}
