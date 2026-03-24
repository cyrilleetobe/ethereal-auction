import Image from "next/image";
import { Clock, Eye, History, ShieldCheck, Trophy, ArrowLeft } from "lucide-react";
import RealtimeBid from "../../../components/RealtimeBid";
import Link from "next/link";

export default function AuctionDetailPage({ params }: { params: { id: string } }) {
  // In a real app, fetch data based on params.id
  const auction = {
    id: params.id,
    title: "Sculpture Temporelle #04",
    description: "Une pièce maîtresse de la collection 'Horizons Fracturés'. Cette sculpture semble figer le temps dans une résine quantique, offrant des reflets différents selon la perspective spatio-temporelle de l'observateur. Certificat d'authenticité inclus sur la blockchain Ethereal.",
    currentPrice: 4.5,
    minBidStep: 0.1,
    timeLeft: "02:15:40",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    author: "Elena V.",
    views: 1204,
    history: [
      { id: 1, user: "0xA1...3F", amount: 4.5, time: "Il y a 2 min" },
      { id: 2, user: "0x7B...9C", amount: 4.2, time: "Il y a 15 min" },
      { id: 3, user: "0x8D...2E", amount: 4.0, time: "Il y a 1h" },
    ]
  };

  return (
    <div className="w-full flex justify-center pb-24 top-4 relative">
      <div className="max-w-7xl w-full">
        <Link href="/auctions" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Retour à la galerie
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Image & Details */}
          <div className="space-y-8">
            <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden glass-panel group">
              <Image 
                src={auction.image}
                alt={auction.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
              />
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2 border border-white/10 text-sm font-medium">
                <Eye className="w-4 h-4 text-ethereal-azure" />
                {auction.views} vues
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-8 space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">{auction.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gradient-to-br from-ethereal-azure to-purple-500"/> Créé par <span className="text-white font-medium">{auction.author}</span></span>
                  <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-green-400" /> Authentifié</span>
                </div>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              <div>
                <h3 className="text-lg font-semibold mb-3 text-white">Description de l'œuvre</h3>
                <p className="text-gray-400 leading-relaxed font-light">{auction.description}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bidding Panel */}
          <div className="space-y-6 lg:sticky lg:top-32 h-fit">
            {/* Action Card */}
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-ethereal-gold/20 blur-[60px] rounded-full" />
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Fin de l'enchère dans</p>
                  <div className="flex items-center gap-2 text-2xl font-mono font-bold text-white">
                    <Clock className="w-6 h-6 text-ethereal-gold animate-pulse" />
                    {auction.timeLeft}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm mb-1">Offre la plus haute</p>
                  <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">{auction.currentPrice} ETH</p>
                </div>
              </div>

              <RealtimeBid auctionId={auction.id} currentPrice={auction.currentPrice} minInitialBid={auction.currentPrice + auction.minBidStep} />
            </div>

            {/* History Card */}
            <div className="glass-panel p-6 rounded-3xl">
              <div className="flex items-center gap-2 mb-6">
                <History className="w-5 h-5 text-gray-400" />
                <h3 className="text-lg font-semibold text-white">Historique des offres</h3>
              </div>
              
              <div className="space-y-4">
                {auction.history.map((bid, i) => (
                  <div key={bid.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 flex items-center justify-center border border-white/10">
                        {i === 0 ? <Trophy className="w-4 h-4 text-ethereal-gold" /> : <span className="text-xs text-gray-500">#{i+1}</span>}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{bid.user}</p>
                        <p className="text-xs text-gray-400">{bid.time}</p>
                      </div>
                    </div>
                    <div className="text-right font-mono font-semibold text-white">
                      {bid.amount} ETH
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
