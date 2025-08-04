"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Appareil = {
  id: number;
  nom: string;
  categorie: string;
};

type Symptom = {
  id: number;
  description: string;
};

type Panne = {
  id: number;
  cause: string;
  verifications: string;
  piecesPossibles: string[];
  appareil: Appareil;
  symptom: Symptom;
};

export default function DiagnosticPage() {
  const [appareils, setAppareils] = useState<Appareil[]>([]);
  const [symptomes, setSymptomes] = useState<Symptom[]>([]);
  const [pannes, setPannes] = useState<Panne[]>([]);
  const [selectedAppareil, setSelectedAppareil] = useState<string>("");
  const [selectedSymptom, setSelectedSymptom] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Charger les appareils et symptômes
    Promise.all([
      fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "appareils" }),
      }).then((res) => res.json()),
      fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "symptomes" }),
      }).then((res) => res.json()),
    ])
      .then(([appareilsData, symptomesData]) => {
        setAppareils(appareilsData);
        setSymptomes(symptomesData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const searchPannes = async () => {
      const params = new URLSearchParams();
      if (selectedAppareil) params.append("appareilId", selectedAppareil);
      if (selectedSymptom) params.append("symptomId", selectedSymptom);

      try {
        const response = await fetch(`/api/diagnostic?${params}`);
        const data = await response.json();
        setPannes(data);
      } catch (error) {
        console.error("Erreur lors du diagnostic:", error);
      }
    };

    if (selectedAppareil || selectedSymptom) {
      searchPannes();
    } else {
      setPannes([]);
    }
  }, [selectedAppareil, selectedSymptom]);

  if (loading) {
    return (
      <main className="p-8">
        <div className="text-center">Chargement...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-12">
          <Link
            href="/"
            className="inline-block mb-4 text-red-600 hover:text-red-700 transition-colors"
          >
            ← Retour à l&apos;accueil
          </Link>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Diagnostic de Pannes
          </h1>
          <p className="text-lg text-gray-600">
            Trouvez la cause et la solution pour vos appareils électriques
          </p>
        </div>

        {/* Formulaire de recherche */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Sélectionnez votre problème
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Appareil concerné
              </label>
              <select
                value={selectedAppareil}
                onChange={(e) => setSelectedAppareil(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Tous les appareils</option>
                {appareils.map((appareil) => (
                  <option key={appareil.id} value={appareil.id.toString()}>
                    {appareil.nom} ({appareil.categorie})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Symptôme observé
              </label>
              <select
                value={selectedSymptom}
                onChange={(e) => setSelectedSymptom(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Tous les symptômes</option>
                {symptomes.map((symptom) => (
                  <option key={symptom.id} value={symptom.id.toString()}>
                    {symptom.description}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Résultats */}
        {pannes.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                Diagnostics trouvés ({pannes.length})
              </h2>
            </div>

            <div className="divide-y divide-gray-200">
              {pannes.map((panne) => (
                <div key={panne.id} className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-red-600 font-bold text-lg">
                          ⚠️
                        </span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {panne.appareil.nom} - {panne.symptom.description}
                        </h3>
                        <span className="inline-block bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                          {panne.appareil.categorie}
                        </span>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-red-700 mb-2">
                            🔍 Cause probable :
                          </h4>
                          <p className="text-gray-700">{panne.cause}</p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-blue-700 mb-2">
                            🔧 Vérifications à effectuer :
                          </h4>
                          <p className="text-gray-700">{panne.verifications}</p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-green-700 mb-2">
                            🛠️ Pièces possibles à remplacer :
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {panne.piecesPossibles.map((piece, index) => (
                              <span
                                key={index}
                                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                              >
                                {piece.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(selectedAppareil || selectedSymptom) && pannes.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="text-gray-500">
              <span className="text-4xl mb-4 block">🤔</span>
              <h3 className="text-lg font-semibold mb-2">
                Aucun diagnostic trouvé
              </h3>
              <p>
                Essayez de modifier vos critères de recherche ou contactez un
                professionnel.
              </p>
            </div>
          </div>
        )}

        {!selectedAppareil && !selectedSymptom && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-blue-600 text-lg">💡</span>
              <h3 className="text-lg font-semibold text-blue-800">
                Comment utiliser le diagnostic
              </h3>
            </div>
            <p className="text-blue-700">
              Sélectionnez l&apos;appareil qui pose problème et/ou le symptôme
              que vous observez pour obtenir des conseils de dépannage et les
              pièces potentiellement défaillantes.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
