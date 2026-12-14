-- CreateTable
CREATE TABLE "Instructor" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "yearsExperience" INTEGER NOT NULL,
    "bio" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "linkedin" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Course" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "shortTitle" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "durationWeeks" INTEGER NOT NULL,
    "lessons" INTEGER NOT NULL,
    "projectsCount" INTEGER NOT NULL,
    "students" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "rating" REAL NOT NULL,
    "reviewsCount" INTEGER NOT NULL,
    "certificate" BOOLEAN NOT NULL DEFAULT true,
    "thumbnailIcon" TEXT NOT NULL,
    "thumbnailSecondaryIcon" TEXT,
    "thumbnailFrom" TEXT NOT NULL,
    "thumbnailTo" TEXT NOT NULL,
    "thumbnailGlow" TEXT NOT NULL,
    "overview" TEXT NOT NULL,
    "whatYouWillLearn" TEXT NOT NULL,
    "skills" TEXT NOT NULL,
    "curriculum" TEXT NOT NULL,
    "projects" TEXT NOT NULL,
    "tools" TEXT NOT NULL,
    "requirements" TEXT NOT NULL,
    "whoIsThisFor" TEXT NOT NULL,
    "certificateBlurb" TEXT NOT NULL,
    "reviews" TEXT NOT NULL,
    "faq" TEXT NOT NULL,
    "instructorId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Course_instructorId_fkey" FOREIGN KEY ("instructorId") REFERENCES "Instructor" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Instructor_slug_key" ON "Instructor"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Course_slug_key" ON "Course"("slug");
