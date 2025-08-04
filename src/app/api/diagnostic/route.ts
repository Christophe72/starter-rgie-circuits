import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const appareilId = url.searchParams.get("appareilId");
    const symptomId = url.searchParams.get("symptomId");

    const whereClause: { appareilId?: number; symptomId?: number } = {};

    if (appareilId) {
      whereClause.appareilId = parseInt(appareilId);
    }

    if (symptomId) {
      whereClause.symptomId = parseInt(symptomId);
    }

    const pannes = await prisma.panne.findMany({
      where: whereClause,
      include: {
        appareil: true,
        symptom: true,
      },
      orderBy: {
        appareil: {
          nom: "asc",
        },
      },
    });

    // Convertir les pièces possibles de string vers array
    const pannesFormatted = pannes.map((panne) => ({
      ...panne,
      piecesPossibles: panne.piecesPossibles
        ? panne.piecesPossibles.split(",").map((p) => p.trim())
        : [],
    }));

    return NextResponse.json(pannesFormatted);
  } catch (error) {
    console.error("Erreur lors de la récupération des pannes:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des pannes" },
      { status: 500 }
    );
  }
}

// Récupérer tous les appareils et symptômes
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "appareils") {
      const appareils = await prisma.appareil.findMany({
        orderBy: {
          nom: "asc",
        },
      });
      return NextResponse.json(appareils);
    }

    if (action === "symptomes") {
      const symptomes = await prisma.symptom.findMany({
        orderBy: {
          description: "asc",
        },
      });
      return NextResponse.json(symptomes);
    }

    return NextResponse.json({ error: "Action non reconnue" }, { status: 400 });
  } catch (error) {
    console.error("Erreur lors de la récupération des données:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des données" },
      { status: 500 }
    );
  }
}
