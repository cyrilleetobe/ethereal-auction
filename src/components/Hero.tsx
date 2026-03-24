"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-ethereal-azure/20 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 left-1/3 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-ethereal-gold/10 blur-[100px] rounded-full pointer-events-none -z-10 animate-float" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
      >
        <Sparkles className="w-4 h-4 text-ethereal-gold" />
        <span className="text-sm font-medium tracking-wide text-gray-200">La nouvelle ère des enchères</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500"
      >
        Acquérez <br className="md:hidden" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-ethereal-azure to-purple-500">l'Exception</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 font-light"
      >
        Plongez dans un paradis numérique où chaque objet raconte une histoire. Des enchères en temps réel, d'une fluidité absolue.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <Link href="/auctions" className="group relative px-8 py-4 bg-ethereal-azure text-white font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,127,255,0.4)]">
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
          <span className="relative flex items-center gap-2">
            Explorer les trésors <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
        <Link href="/sell" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full hover:bg-white/10 transition-colors">
          Vendre un objet
        </Link>
      </motion.div>
    </section>
  );
}
