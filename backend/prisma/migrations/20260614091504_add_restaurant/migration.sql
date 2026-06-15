-- CreateTable
CREATE TABLE "Restaurant" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "destination_id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "cuisine" TEXT NOT NULL,
    "rating" REAL NOT NULL,
    "price_range" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    CONSTRAINT "Restaurant_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "Destination" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
