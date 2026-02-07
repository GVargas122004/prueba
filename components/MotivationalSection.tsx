
import React, { useState } from 'react';
import { getMotivationalQuote } from '../geminiService';
import { Sparkles, Send } from 'lucide-react';

export const MotivationalSection: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInspire = async () => {
    if (!goal.trim()) return;
    setLoading(true);
    const result = await getMotivationalQuote(goal);
    setQuote(result);
    setLoading(false);
  };

  return (
    <section className="py-16 bg-blue-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-yellow-400 opacity-10 rounded-full blur-3xl"></div>
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 flex items-center justify-center gap-2">
            <Sparkles className="text-yellow-400" />
            Flow AI: Tu Motivación Deportiva
          </h2>
          <p className="text-blue-200">¿Qué quieres lograr hoy en la cancha? Cuéntanos y recibe un consejo de nuestro Coach IA.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Ej: Mejorar mi salto vertical o aprender a recibir mejor"
            className="flex-1 px-6 py-4 rounded-full bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          />
          <button
            onClick={handleInspire}
            disabled={loading}
            className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-yellow-400/20 disabled:opacity-50"
          >
            {loading ? "Pensando..." : "Inspirarme"}
            <Send className="w-4 h-4" />
          </button>
        </div>

        {quote && (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl animate-fade-in">
            <p className="text-2xl italic font-medium text-center text-yellow-100">
              "{quote}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
