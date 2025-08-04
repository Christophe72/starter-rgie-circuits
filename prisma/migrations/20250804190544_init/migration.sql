-- CreateTable
CREATE TABLE "CircuitType" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "section" TEXT NOT NULL,
    "longueurMax" INTEGER NOT NULL,
    "disjoncteur" INTEGER NOT NULL,
    "typeCourbe" TEXT NOT NULL,
    "differentiel" TEXT NOT NULL,
    "remarque" TEXT
);

-- CreateTable
CREATE TABLE "NormeRGIE" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "article" TEXT NOT NULL,
    "description" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Appareil" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "categorie" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Symptom" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "description" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Panne" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "appareilId" INTEGER NOT NULL,
    "symptomId" INTEGER NOT NULL,
    "cause" TEXT NOT NULL,
    "verifications" TEXT NOT NULL,
    "piecesPossibles" TEXT NOT NULL,
    CONSTRAINT "Panne_appareilId_fkey" FOREIGN KEY ("appareilId") REFERENCES "Appareil" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Panne_symptomId_fkey" FOREIGN KEY ("symptomId") REFERENCES "Symptom" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
