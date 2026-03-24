import FeaturedAuctions from "@/components/FeaturedAuctions";
import { Search, SlidersHorizontal } from "lucide-react";

export default function AuctionsPage() {
  return (
    <div className="w-full">
      <div className="mb-12 flex flex-col md:flex-row gap-6 items-end justify-between">
        <div className="flex-1 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
            Galerie d'Enchères
          </h1>
          <p className="text-gray-400 text-lg">Découvrez des pièces uniques d'art numérique, d'antiquités futuristes et d'artefacts exclusifs.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-ethereal-azure transition-colors"
            />
          </div>
          <button className="bg-white/5 border border-white/10 p-2 rounded-full hover:bg-white/10 transition-colors shrink-0">
            <SlidersHorizontal className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </div>

      <FeaturedAuctions />
    </div>
  );
}
