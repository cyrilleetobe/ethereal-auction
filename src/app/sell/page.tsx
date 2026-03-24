export default function SellPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 w-full">
      <div className="w-full max-w-2xl text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
          Proposez une œuvre
        </h1>
        <p className="text-xl text-gray-400">
          Le formulaire de soumission est en cours de création.
        </p>
        <div className="glass-panel p-8 rounded-3xl mt-12 w-full text-center">
           <p className="text-gray-300">Notre équipe de curateurs examinera bientôt vos propositions d'enchères.</p>
        </div>
      </div>
    </div>
  );
}
