"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Norme = {
  id: number;
  article: string;
  description: string;
};

export default function NormesPage() {
  const [normes, setNormes] = useState<Norme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/normes")
      .then((res) => res.json())
      .then((data) => {
        setNormes(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="p-8">
        <div className="text-center">Chargement...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-12">
          <Link
            href="/"
            className="inline-block mb-4 text-green-600 hover:text-green-700 transition-colors"
          >
            ← Retour à l&apos;accueil
          </Link>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Normes RGIE</h1>
          <p className="text-lg text-gray-600">
            Règlement Général sur les Installations Électriques
          </p>
        </div>

        {/* Liste des normes */}
        <div className="bg-white rounded-xl shadow-lg">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">
              Articles de référence
            </h2>
          </div>

          {normes.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              Aucune norme trouvée
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {normes.map((norme) => (
                <div
                  key={norme.id}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-800 rounded-full font-bold text-sm">
                        {norme.article}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        Article {norme.article}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {norme.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info supplémentaire */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-blue-600 text-lg">ℹ️</span>
            <h3 className="text-lg font-semibold text-blue-800">
              Information importante
            </h3>
          </div>
          <p className="text-blue-700">
            Ces normes RGIE sont des références essentielles pour garantir la
            sécurité des installations électriques en Belgique. Consultez
            toujours la dernière version officielle du RGIE pour des
            informations complètes et à jour.
          </p>
        </div>
      </div>
    </main>
  );
}
