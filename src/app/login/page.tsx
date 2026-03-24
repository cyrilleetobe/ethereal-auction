import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 w-full">
      <div className="w-full max-w-md p-8 glass-panel rounded-3xl space-y-8 relative">
        <Link href="/" className="absolute top-8 left-8 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="text-center pt-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Connexion</h1>
          <p className="text-gray-400 mt-2">Accédez à votre compte Ethereal</p>
        </div>
        
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center text-sm text-gray-300">
          L'authentification sera implémentée via Supabase Auth pour assurer la sécurité de vos données.
        </div>
      </div>
    </div>
  );
}
