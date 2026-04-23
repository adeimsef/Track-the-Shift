import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SiYoutube, SiX, SiInstagram, SiSubstack } from "react-icons/si";
import { ArrowRight, Play, PenTool, Video, Eye, Compass, ChevronDown } from "lucide-react";

import mascot from "@assets/j9gap4_1776951946223.jpg";
import purpleBurst from "@assets/-57a9rb_1776951961488.jpg";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 md:px-12 md:py-8 mix-blend-difference text-white">
        <div className="font-display font-bold text-xl tracking-tighter uppercase flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shadow-[0_0_15px_rgba(153,51,255,0.5)]">
            <img src={mascot} alt="Adeimsef" className="w-full h-full object-cover grayscale brightness-125 contrast-150" />
          </div>
          @adeimsef
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-widest uppercase">
          <a href="#manifesto" className="hover:text-primary transition-colors">Manifesto</a>
          <a href="#crafts" className="hover:text-primary transition-colors">The Craft</a>
          <a href="#channel" className="hover:text-primary transition-colors">Track the Shift</a>
          <a href="#connect" className="px-6 py-2.5 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all">
            Connect
          </a>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative h-screen flex flex-col items-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: yHero, opacity: opacityHero }}
        >
          <img 
            src={purpleBurst} 
            alt="Purple Light Burst" 
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center justify-center flex-1 pt-24 pb-28">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border border-primary/30 mb-6 shadow-[0_0_80px_rgba(153,51,255,0.4)] relative group"
          >
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-700" />
            <img src={mascot} alt="Adeimsef Silhouette" className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 scale-105" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9]"
          >
            Track the <span className="text-primary relative inline-block">
              Shift.
              <span className="absolute -bottom-4 left-0 right-0 h-1 bg-primary blur-[2px]"></span>
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-3xl font-light leading-relaxed"
          >
            I explore money, power, and the hidden shifts that shape who really runs the game.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <a href="#manifesto" className="text-muted-foreground hover:text-white transition-colors flex flex-col items-center gap-3 group">
            <span className="text-xs uppercase tracking-[0.3em]">Scroll to Uncover</span>
            <ChevronDown className="w-6 h-6 group-hover:translate-y-2 transition-transform" />
          </a>
        </motion.div>
      </section>

      {/* 2. Manifesto Section */}
      <section id="manifesto" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="lg:col-span-7"
            >
              <motion.h2 variants={itemVariants} className="text-sm text-primary uppercase tracking-[0.4em] font-bold mb-6">The Manifesto</motion.h2>
              <motion.h3 variants={itemVariants} className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-10">
                Reading between<br/>the lines.
              </motion.h3>
              <div className="space-y-8 text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
                <motion.p variants={itemVariants}>
                  Most people see the surface. They see the headlines, the stock tickers, the manufactured narratives designed to pacify the masses.
                </motion.p>
                <motion.p variants={itemVariants} className="text-foreground font-medium">
                  I look at what moves beneath them.
                </motion.p>
                <motion.p variants={itemVariants}>
                  As a digital narrator, I deconstruct power structures. I trace how wealth moves invisibly through the world and who is pulling the strings. My work is not for those who want comfortable lies—it is for those ready for the uncomfortable truth.
                </motion.p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl">
                <img src={mascot} alt="Adeimsef" className="w-full h-full object-cover scale-110" />
                <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/20 to-primary/30 mix-blend-overlay" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. The Craft Section */}
      <section id="crafts" className="py-40 px-6 relative bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-24 md:w-2/3"
          >
            <h2 className="text-sm text-primary uppercase tracking-[0.4em] font-bold mb-6">The Arsenal</h2>
            <h3 className="text-5xl md:text-7xl font-display font-bold">Tools of the Trade</h3>
            <p className="mt-8 text-2xl text-muted-foreground font-light leading-relaxed">
              Exposing the invisible requires precision. I use narrative, visuals, and words to tear down the veil.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            {[
              {
                icon: <PenTool className="w-8 h-8" />,
                title: "Writing",
                desc: "Sharpening ideas into weapons. Distilling complex macro-economic shifts and power dynamics into sharp, undeniable prose."
              },
              {
                icon: <Video className="w-8 h-8" />,
                title: "Video Editing",
                desc: "Crafting the visual narrative. Pacing, rhythm, and atmosphere designed to hold attention and drive the message home."
              },
              {
                icon: <Compass className="w-8 h-8" />,
                title: "Storytelling",
                desc: "Connecting the dots. Taking disparate data points and weaving them into compelling, cinematic arcs that reveal the broader truth."
              }
            ].map((craft, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2, duration: 0.8, ease: "easeOut" }}
                className="p-10 md:p-12 rounded-3xl bg-background border border-white/5 hover:border-primary/50 hover:bg-white/[0.02] transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="w-20 h-20 rounded-full bg-black border border-white/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg">
                  {craft.icon}
                </div>
                <h4 className="text-3xl font-display font-bold mb-6">{craft.title}</h4>
                <p className="text-lg text-muted-foreground leading-relaxed font-light">{craft.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Track the Shift Showcase */}
      <section id="channel" className="py-40 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-screen">
          <img src={purpleBurst} alt="Background texture" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary mb-8">
                <SiYoutube className="w-5 h-5" />
                <span className="text-sm font-bold tracking-widest uppercase">YouTube Channel</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-display font-black mb-8 leading-[0.9] tracking-tight">
                Track the Shift.
              </h2>
              <p className="text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed font-light">
                The main stage. A cinematic exploration dedicated to dissecting modern power, institutional leverage, and the silent transfer of wealth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <a 
                  href="https://youtube.com/@adeimsef"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-5 rounded-full font-bold text-lg hover:bg-primary hover:text-white hover:scale-105 transition-all duration-300"
                >
                  Watch Latest Video <Play className="w-5 h-5 fill-current" />
                </a>
                <a 
                  href="https://youtube.com/@adeimsef?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-transparent text-white border border-white/20 px-8 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300"
                >
                  Subscribe Channel
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex-1 w-full relative"
            >
              {/* Decorative elements behind video */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-purple-900/30 blur-2xl rounded-3xl opacity-50" />
              
              <div className="aspect-[16/9] bg-black rounded-2xl border border-white/20 flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-2xl">
                <img src={mascot} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-1000 grayscale-[30%]" alt="Video thumbnail" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                
                <div className="w-24 h-24 bg-primary/90 backdrop-blur-md rounded-full flex items-center justify-center text-white relative z-10 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(153,51,255,0.6)]">
                  <Play className="w-10 h-10 fill-current ml-2" />
                </div>
                
                <div className="absolute bottom-8 left-8 right-8 text-left z-10">
                  <div className="text-primary text-sm font-bold tracking-widest uppercase mb-2">Latest Intel</div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white leading-tight">The Silent Takeover: How Wealth is Extracted in Plain Sight</h3>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Interstitial Quote */}
      <section className="py-40 px-6 relative border-y border-white/5 flex items-center justify-center">
        <div className="absolute inset-0 bg-black" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <Eye className="w-12 h-12 text-primary mx-auto mb-10 opacity-50" />
            <h2 className="text-4xl md:text-6xl font-display font-medium leading-tight text-white/90">
              "The game isn't rigged.<br/>
              <span className="text-primary font-bold italic">It's designed.</span><br/>
              To win, you must first understand the architecture of the board."
            </h2>
          </motion.div>
        </div>
      </section>

      {/* 6. Footer / Connect */}
      <section id="connect" className="py-40 px-6 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary/10 to-transparent" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl font-display font-black mb-10 tracking-tight">Ready to see clearly?</h2>
            <p className="text-2xl text-muted-foreground mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              Whether you want to collaborate on a narrative project or just join the movement, the shift is happening. Don't be left behind.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <a href="mailto:contact@adeimsef.com" className="w-full sm:w-auto px-10 py-5 rounded-full bg-primary text-white font-bold text-xl hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(153,51,255,0.4)]">
                Initiate Contact
              </a>
              <div className="flex items-center gap-4">
                <a href="https://x.com/adeimsef" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-primary hover:bg-primary/20 hover:text-white transition-all duration-300 group">
                  <SiX className="w-6 h-6 text-muted-foreground group-hover:text-white transition-colors" />
                </a>
                <a href="https://instagram.com/adeimsef" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-primary hover:bg-primary/20 hover:text-white transition-all duration-300 group">
                  <SiInstagram className="w-6 h-6 text-muted-foreground group-hover:text-white transition-colors" />
                </a>
                <a href="https://youtube.com/@adeimsef" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#FF0000] hover:bg-[#FF0000]/20 hover:text-white transition-all duration-300 group">
                  <SiYoutube className="w-6 h-6 text-muted-foreground group-hover:text-white transition-colors" />
                </a>
                <a href="https://substack.com/@adeimsef" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#FF6719] hover:bg-[#FF6719]/20 hover:text-white transition-all duration-300 group">
                  <SiSubstack className="w-6 h-6 text-muted-foreground group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-40 pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-6 md:mb-0">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
              <img src={mascot} alt="Adeimsef" className="w-full h-full object-cover grayscale" />
            </div>
            <span className="font-display font-bold text-white tracking-widest uppercase">
              @adeimsef
            </span>
          </div>
          <div className="flex items-center gap-8 mb-6 md:mb-0 text-xs tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
          <p className="text-xs tracking-widest uppercase">© {new Date().getFullYear()} Adeimsef. All rights reserved.</p>
        </div>
      </section>
    </div>
  );
}
