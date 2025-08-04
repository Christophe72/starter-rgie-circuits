import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const circuits = await prisma.circuitType.findMany({
      orderBy: {
        nom: "asc",
      },
    });
    return NextResponse.json(circuits);
  } catch (error) {
    console.error("Erreur lors de la récupération des circuits:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des circuits" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const circuit = await prisma.circuitType.create({
      data: body,
    });
    return NextResponse.json(circuit);
  } catch (error) {
    console.error("Erreur lors de la création du circuit:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du circuit" },
      { status: 500 }
    );
  }
}
