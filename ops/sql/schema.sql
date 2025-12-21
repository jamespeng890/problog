-- SQL Schema for the Enterprise CMS
-- All tables use the InnoDB engine for transaction support.

SET NAMES utf8mb4;

--
-- Table structure for table `users`
--
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(60) NOT NULL UNIQUE,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `passwordHash` VARCHAR(255) NOT NULL,
  `displayName` VARCHAR(250) NOT NULL,
  `role` ENUM('administrator', 'editor', 'author', 'subscriber') NOT NULL DEFAULT 'subscriber',
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Table structure for table `posts`
--
CREATE TABLE IF NOT EXISTS `posts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `authorId` INT UNSIGNED NOT NULL,
  `title` TEXT NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `excerpt` TEXT,
  `content` LONGTEXT,
  `status` ENUM('published', 'draft', 'pending', 'private', 'trash') NOT NULL DEFAULT 'draft',
  `commentStatus` ENUM('open', 'closed') NOT NULL DEFAULT 'open',
  `commentCount` INT UNSIGNED NOT NULL DEFAULT 0,
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`authorId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Table structure for table `comments`
--
CREATE TABLE IF NOT EXISTS `comments` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `postId` INT UNSIGNED NOT NULL,
  `authorName` VARCHAR(250) NOT NULL,
  `authorEmail` VARCHAR(100) NOT NULL,
  `authorUrl` VARCHAR(255),
  `content` TEXT NOT NULL,
  `status` ENUM('published', 'pending', 'trash') NOT NULL DEFAULT 'pending',
  `parentId` INT UNSIGNED DEFAULT NULL,
  `createdAt` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`postId`) REFERENCES `posts` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`parentId`) REFERENCES `comments` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
