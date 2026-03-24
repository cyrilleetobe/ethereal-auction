"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

interface RealtimeBidProps {
  auctionId: string;
  currentPrice: number;
  minInitialBid: number;
}

export default function RealtimeBid({ auctionId, currentPrice, minInitialBid }: RealtimeBidProps) {
  const [bidAmount, setBidAmount] = useState<number>(minInitialBid);
  const [isBidding, setIsBidding] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleBid = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bidAmount <= currentPrice) return;
    
    setIsBidding(true);
    // Simulate API call and Realtime connection with Supabase
    setTimeout(() => {
      setIsBidding(false);
      setSuccessMsg("Votre offre a été placée avec succès !");
      setTimeout(() => setSuccessMsg(""), 4000);
    }, 1500);
  };

  return (
    <div className="relative z-10">
      <form onSubmit={handleBid} className="space-y-4">
        <div>
          <label htmlFor="bid" className="block text-sm text-gray-400 mb-2">Votre offre (ETH)</label>
          <div className="relative">
            <input
              id="bid"
              type="number"
              step="0.1"
              min={minInitialBid}
              value={bidAmount}
              onChange={(e) => setBidAmount(parseFloat(e.target.value))}
              className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-xl font-bold text-white focus:outline-none focus:border-ethereal-azure transition-colors"
              disabled={isBidding}
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 font-medium tracking-wide">
              ETH
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">Le pas d'enchère minimum est de 0.1 ETH</p>
        </div>

        <button
          type="submit"
          disabled={isBidding || bidAmount <= currentPrice}
          className="w-full relative group overflow-hidden bg-white text-black font-bold py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-ethereal-azure to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity" />
          <span className="relative flex items-center justify-center gap-2">
            {isBidding ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
              />
            ) : (
              <>
                <Zap className="w-5 h-5" /> Placer l'offre
              </>
            )}
          </span>
        </button>
      </form>

      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute -bottom-16 left-0 right-0 text-center text-green-400 text-sm font-medium bg-green-400/10 border border-green-400/20 py-3 rounded-xl backdrop-blur-md shadow-[0_0_20px_rgba(74,222,128,0.2)]"
          >
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
