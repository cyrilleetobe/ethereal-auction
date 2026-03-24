"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Gavel, Search, User } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Enchères", path: "/auctions" },
    { name: "Vendre", path: "/sell" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl"
      >
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 15 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Gavel className="w-6 h-6 text-ethereal-azure" />
          </motion.div>
          <span className="font-bold text-lg tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-ethereal-azure transition-colors">
            ETHEREAL
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-sm font-medium transition-colors hover:text-ethereal-azure relative ${
                pathname === link.path ? "text-ethereal-azure" : "text-gray-300"
              }`}
            >
              {link.name}
              {pathname === link.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 top-full h-[2px] w-full bg-ethereal-azure rounded-full mt-1"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <Search className="w-5 h-5 text-gray-300" />
          </button>
          <Link href="/login" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,127,255,0.3)]">
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">Connexion</span>
          </Link>
        </div>
      </motion.nav>
    </header>
  );
}
