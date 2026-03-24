"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

const DUMMY_AUCTIONS = [
  {
    id: "1",
    title: "Sculpture Temporelle #04",
    price: "4.5 ETH",
    timeLeft: "02:15:40",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    author: "Elena V."
  },
  {
    id: "2",
    title: "Concept Art Rétrofutur",
    price: "1.2 ETH",
    timeLeft: "12:45:10",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2564&auto=format&fit=crop",
    author: "Zain K."
  },
  {
    id: "3",
    title: "Éclat Stellaire",
    price: "8.0 ETH",
    timeLeft: "00:05:12",
    image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2564&auto=format&fit=crop",
    author: "CosmoArt"
  }
];

export default function FeaturedAuctions() {
  return (
    <section className="py-24">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-2">Enchères en vedette</h2>
          <p className="text-gray-400">Les œuvres les plus convoitées du moment.</p>
        </div>
        <Link href="/auctions" className="text-ethereal-azure hover:text-white transition-colors text-sm font-medium flex items-center gap-1">
          Tout voir <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_AUCTIONS.map((auction, idx) => (
          <motion.div
            key={auction.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <Link href={`/auctions/${auction.id}`} className="block group">
              <div className="glass-panel rounded-2xl p-4 overflow-hidden relative">
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-4">
                  <Image 
                    src={auction.image}
                    alt={auction.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-ethereal-gold" />
                    <span className="text-xs font-semibold text-white">{auction.timeLeft}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg max-w-[70%] text-white group-hover:text-ethereal-azure transition-colors line-clamp-1">{auction.title}</h3>
                  <div className="text-right shrink-0 ml-2">
                    <p className="text-xs text-gray-400 mb-0.5">Offre actuelle</p>
                    <p className="font-bold text-white text-sm">{auction.price}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-ethereal-azure to-purple-500" />
                  <span className="text-xs text-gray-400">par {auction.author}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
