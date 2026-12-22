-- ============================================================================
-- PRIMA SOLAR ENERGI (PT. PRIMALAYAN CITRA MANDIRI)
-- Skema Database MySQL 8.0 / MariaDB untuk Aplikasi Node.js + React di cPanel
-- Catatan cPanel: Pilih database Anda terlebih dahulu di phpMyAdmin lalu klik Import.
-- ============================================================================

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `cms_site_state` (
  `id` INT UNSIGNED NOT NULL,
  `state_json` LONGTEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `customer_leads` (
  `id` VARCHAR(64) NOT NULL,
  `full_name` VARCHAR(150) NOT NULL,
  `company_or_home` VARCHAR(180) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(160) NOT NULL DEFAULT '',
  `city` VARCHAR(120) NOT NULL,
  `monthly_bill_idr` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `recommended_kwp` DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  `system_type` VARCHAR(30) NOT NULL DEFAULT 'hybrid',
  `estimated_investment_idr` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `status` VARCHAR(40) NOT NULL DEFAULT 'Baru',
  `source` VARCHAR(80) NOT NULL DEFAULT 'Form Website',
  `notes` TEXT,
  `follow_up_logs_json` LONGTEXT,
  `created_at` VARCHAR(40) NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cms_admin_auth` (
  `id` INT UNSIGNED NOT NULL,
  `username` VARCHAR(80) NOT NULL DEFAULT 'adminprimalayan',
  `password_hash` VARCHAR(255) NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
