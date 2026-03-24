"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Gavel, Clock } from 'lucide-react';

interface AuctionCardProps {
  title: string;
  currentBid: number;
  image: string;
  endTime: string;
}

/**
 * Composant AuctionCard - Design "High-End"
 * Utilise des transitions fluides et un effet de verre
 */
export const AuctionCard = ({ title, currentBid, image, endTime }: AuctionCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Courbe de transition naturelle
      className="relative group overflow-hidden rounded-3xl border border-white/10 bg-ethereal-glass backdrop-blur-xl p-4"
    >
      {/* Image HD avec effet de zoom */}
      <div className="relative h-64 overflow-hidden rounded-2xl">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-light text-white flex items-center gap-2">
          <Clock size={14} className="text-ethereal-gold" />
          {endTime}
        </div>
      </div>

      {/* Contenu textuel */}
      <div className="mt-6 space-y-4">
        <h3 className="text-xl font-light tracking-tight text-white/90">{title}</h3>
        
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Enchère actuelle</p>
            <p className="text-2xl font-semibold text-ethereal-gold tracking-tighter">
              {currentBid.toLocaleString('fr-FR')} €
            </p>
          </div>
          
          <button className="bg-white text-black px-6 py-2 rounded-full font-medium transition-all hover:bg-ethereal-gold hover:text-white flex items-center gap-2">
            <Gavel size={18} />
            Miser
          </button>
        </div>
      </div>
    </motion.div>
  );
};