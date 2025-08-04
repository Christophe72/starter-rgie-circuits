"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Circuit = {
  id: number;
  nom: string;
  section: string;
  longueurMax: number;
  disjoncteur: number;
  typeCourbe: string;
  differentiel: string;
  remarque?: string;
};

export default function HomePage() {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/circuits")
      .then((res) => res.json())
      .then((data) => {
        setCircuits(data);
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
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* En-tête */}
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Application RGIE Circuits
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Gestion des circuits électriques selon les normes RGIE belges et
            diagnostic de pannes
          </p>

          {/* Navigation rapide */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Link
              href="/normes"
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
                📋
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Normes RGIE
              </h3>
              <p className="text-gray-600">
                Consultez les articles de référence du règlement
              </p>
            </Link>

            <Link
              href="/diagnostic"
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
                🔧
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Diagnostic
              </h3>
              <p className="text-gray-600">
                Recherchez des solutions aux pannes d&apos;appareils
              </p>
            </Link>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Circuits Types
              </h3>
              <p className="text-gray-600">
                Voir ci-dessous les spécifications des circuits
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Circuits */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Circuits Types selon RGIE
          </h2>

          {circuits.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">Aucun circuit trouvé</div>
              <p className="text-sm text-gray-400">
                Assurez-vous que la base de données est initialisée avec les
                données d&apos;exemple
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {circuits.map((circuit) => (
                <div
                  key={circuit.id}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    {circuit.nom}
                  </h3>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Section:</span>
                      <span className="font-medium text-gray-800">
                        {circuit.section}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Longueur max:</span>
                      <span className="font-medium text-gray-800">
                        {circuit.longueurMax}m
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Disjoncteur:</span>
                      <span className="font-medium text-gray-800">
                        {circuit.disjoncteur}A
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Type courbe:</span>
                      <span className="font-medium text-gray-800">
                        {circuit.typeCourbe}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Différentiel:</span>
                      <span className="font-medium text-gray-800">
                        {circuit.differentiel}
                      </span>
                    </div>

                    {circuit.remarque && (
                      <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400">
                        <p className="text-sm text-yellow-800">
                          <strong>Remarque:</strong> {circuit.remarque}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-300">
            Application RGIE Circuits - Conforme aux normes électriques belges
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Développée avec Next.js 15 et Tailwind CSS
          </p>
        </div>
      </footer>
    </main>
  );
}
