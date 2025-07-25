-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT,
    "avatar" TEXT,
    "bio" TEXT,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "userType" TEXT NOT NULL DEFAULT 'SCHOOL_MEMBER',
    "schoolId" TEXT,
    "isEmailVerified" BOOLEAN NOT NULL DEFAULT false,
    "associatedEmail" TEXT,
    "experience" INTEGER NOT NULL DEFAULT 0,
    "lastCommentDate" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "users_schoolId_fkey" FOREIGN KEY ("schoolId") REFERENCES "schools" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "users_associatedEmail_fkey" FOREIGN KEY ("associatedEmail") REFERENCES "users" ("email") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_users" ("associatedEmail", "avatar", "bio", "createdAt", "email", "id", "isEmailVerified", "name", "password", "role", "schoolId", "updatedAt", "userType", "username") SELECT "associatedEmail", "avatar", "bio", "createdAt", "email", "id", "isEmailVerified", "name", "password", "role", "schoolId", "updatedAt", "userType", "username" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
