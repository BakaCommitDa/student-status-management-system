-- CreateTable
CREATE TABLE `StudentAccount` (
    `id` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'student',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StudentPersonal` (
    `id` VARCHAR(191) NOT NULL,
    `academicStatus` VARCHAR(191) NOT NULL,
    `gpa` DOUBLE NOT NULL,
    `intellectualScore` DOUBLE NOT NULL,
    `totalCredits` INTEGER NOT NULL,
    `retakeStatus` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StudentSelectedCourse` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `studentId` VARCHAR(191) NOT NULL,
    `courseName` VARCHAR(191) NOT NULL,
    `courseType` VARCHAR(191) NOT NULL,
    `courseCategory` VARCHAR(191) NOT NULL,
    `credits` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AdminAccount` (
    `id` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'admin',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `StudentPersonal` ADD CONSTRAINT `StudentPersonal_id_fkey` FOREIGN KEY (`id`) REFERENCES `StudentAccount`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StudentSelectedCourse` ADD CONSTRAINT `StudentSelectedCourse_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `StudentPersonal`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
