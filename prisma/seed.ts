import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Créer les types de circuits
  await prisma.circuitType.createMany({
    data: [
      {
        nom: "Prises Cuisine",
        section: "2.5 mm²",
        longueurMax: 25,
        disjoncteur: 20,
        typeCourbe: "C",
        differentiel: "30mA - Type A",
        remarque: "max 8 prises par circuit",
      },
      {
        nom: "Éclairage",
        section: "1.5 mm²",
        longueurMax: 30,
        disjoncteur: 16,
        typeCourbe: "B",
        differentiel: "30mA - Type AC",
        remarque: "un circuit par étage recommandé",
      },
      {
        nom: "Prises Salon/Chambre",
        section: "2.5 mm²",
        longueurMax: 30,
        disjoncteur: 16,
        typeCourbe: "C",
        differentiel: "30mA - Type AC",
        remarque: "max 12 prises par circuit",
      },
      {
        nom: "Four/Plaque Cuisson",
        section: "6 mm²",
        longueurMax: 15,
        disjoncteur: 32,
        typeCourbe: "C",
        differentiel: "30mA - Type A",
        remarque: "circuit dédié obligatoire",
      },
    ],
  });

  // Créer les normes RGIE
  await prisma.normeRGIE.createMany({
    data: [
      {
        article: "4.4.3",
        description:
          "Chaque circuit prises doit être protégé par un différentiel de 30mA.",
      },
      {
        article: "4.5.2",
        description:
          "La section minimale des conducteurs est de 1.5 mm² pour l'éclairage.",
      },
      {
        article: "4.5.3",
        description:
          "La section minimale des conducteurs est de 2.5 mm² pour les prises.",
      },
      {
        article: "4.6.1",
        description:
          "Les appareils de forte puissance nécessitent un circuit dédié.",
      },
    ],
  });

  // Créer des appareils
  const laveLinge = await prisma.appareil.create({
    data: {
      nom: "Lave-linge",
      categorie: "Buanderie",
    },
  });

  const laveVaisselle = await prisma.appareil.create({
    data: {
      nom: "Lave-vaisselle",
      categorie: "Cuisine",
    },
  });

  const four = await prisma.appareil.create({
    data: {
      nom: "Four",
      categorie: "Cuisine",
    },
  });

  // Créer des symptômes
  const symptomeDisjonction = await prisma.symptom.create({
    data: { description: "Fait disjoncter" },
  });

  const symptomePasDemarre = await prisma.symptom.create({
    data: { description: "Ne démarre pas" },
  });

  const symptomeArretIntendu = await prisma.symptom.create({
    data: { description: "S'arrête en cours de cycle" },
  });

  // Créer des pannes
  await prisma.panne.create({
    data: {
      appareilId: laveLinge.id,
      symptomId: symptomeDisjonction.id,
      cause: "Court-circuit dans la résistance ou carte électronique",
      verifications:
        "Débrancher la résistance puis mesurer à l'ohmmètre. Vérifier humidité et connexions.",
      piecesPossibles: "résistance,carte électronique,fils endommagés",
    },
  });

  await prisma.panne.create({
    data: {
      appareilId: laveLinge.id,
      symptomId: symptomePasDemarre.id,
      cause: "Problème de verrouillage de porte ou sonde de température",
      verifications:
        "Vérifier verrouillage porte, tester sonde température, contrôler alimentation",
      piecesPossibles:
        "verrouillage porte,sonde température,carte électronique",
    },
  });

  await prisma.panne.create({
    data: {
      appareilId: laveVaisselle.id,
      symptomId: symptomeArretIntendu.id,
      cause: "Surchauffe ou problème de pompe de vidange",
      verifications:
        "Contrôler filtres, vérifier pompe de vidange, tester thermostat",
      piecesPossibles: "pompe de vidange,thermostat,filtres",
    },
  });

  await prisma.panne.create({
    data: {
      appareilId: four.id,
      symptomId: symptomeDisjonction.id,
      cause: "Résistance défaillante ou isolation défectueuse",
      verifications:
        "Mesurer résistance à l'ohmmètre, contrôler l'isolation, vérifier connexions",
      piecesPossibles: "résistance,isolation,connecteurs",
    },
  });

  console.log("Base de données initialisée avec succès !");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
