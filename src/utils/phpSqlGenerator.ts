import { AppCmsState } from '../types/solar';

function escapeSql(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

/**
 * Generates a complete, ready-to-import MySQL 8.0 / MariaDB SQL dump
 * reflecting all 7 pages and current live state edited in the CMS Admin Panel.
 */
export function generateMySqlSchemaAndSeed(state: AppCmsState): string {
  const {
    siteSettings,
    animationConfig,
    services,
    projects,
    activities,
    videos,
    brochures,
    testimonials,
    calculatorConfig,
    geoBranches,
    articles,
    faqs,
    leads,
    seoConfig
  } = state;

  const serviceInserts = services
    .map(
      (s) =>
        `('${escapeSql(s.id)}', '${escapeSql(s.slug)}', '${escapeSql(s.title)}', '${escapeSql(s.subtitle)}', '${escapeSql(s.efficiencyBadge)}', '${escapeSql(s.description)}', '${escapeSql(JSON.stringify(s.howItWorks))}', '${escapeSql(s.idealFor)}', '${escapeSql(JSON.stringify(s.tier1Components))}', ${s.warrantyYears}, ${s.startingCapacityKwp})`
    )
    .join(',\n');

  const projectInserts = projects
    .map(
      (p) =>
        `('${escapeSql(p.id)}', '${escapeSql(p.title)}', '${escapeSql(p.clientType)}', '${escapeSql(p.city)}', ${p.capacityKwp}, '${escapeSql(p.systemType)}', ${p.monthlySavingsIdr}, ${p.co2ReducedTonPerYear}, ${p.installedYear}, '${escapeSql(p.panelBrand)}', '${escapeSql(p.inverterBrand)}', '${escapeSql(p.imageUrl)}', '${escapeSql(p.summary)}')`
    )
    .join(',\n');

  const activityInserts = activities
    .map(
      (a) =>
        `('${escapeSql(a.id)}', '${escapeSql(a.title)}', '${escapeSql(a.category)}', '${escapeSql(a.location)}', '${escapeSql(a.capacityKwp)}', '${escapeSql(a.originalAssetCode)}', '${escapeSql(a.description)}')`
    )
    .join(',\n');

  const videoInserts = videos
    .map(
      (v) =>
        `('${escapeSql(v.id)}', '${escapeSql(v.title)}', '${escapeSql(v.youtubeEmbedUrl)}', '${escapeSql(v.youtubeId)}', '${escapeSql(v.duration)}', '${escapeSql(v.category)}', '${escapeSql(v.description)}')`
    )
    .join(',\n');

  const brochureInserts = brochures
    .map(
      (b) =>
        `('${escapeSql(b.id)}', '${escapeSql(b.code)}', '${escapeSql(b.title)}', '${escapeSql(b.type)}', '${escapeSql(b.fileName)}', '${escapeSql(b.fileSize)}', ${b.pagesCount})`
    )
    .join(',\n');

  const testimonialInserts = (testimonials || [])
    .map(
      (tItem) =>
        `('${escapeSql(tItem.id)}', '${escapeSql(tItem.clientName)}', '${escapeSql(tItem.clientRole)}', '${escapeSql(tItem.companyOrResidence)}', '${escapeSql(tItem.sector)}', '${escapeSql(tItem.city)}', '${escapeSql(tItem.systemType)}', ${tItem.capacityKwp}, ${tItem.billBeforeIdr - tItem.billAfterIdr}, ${tItem.savingsPercent}, ${tItem.rating}, '${escapeSql(tItem.installedDate)}', '${escapeSql(tItem.quoteId)}', '${escapeSql(tItem.quoteEn)}')`
    )
    .join(',\n');

  const branchInserts = geoBranches
    .map(
      (b) =>
        `('${escapeSql(b.id)}', '${escapeSql(b.city)}', '${escapeSql(b.province)}', '${escapeSql(b.slug)}', '${escapeSql(b.address)}', '${escapeSql(b.phone)}', '${escapeSql(b.whatsapp)}', ${b.peakSunHours}, ${b.completedProjectsCount}, ${b.totalInstalledMw}, '${escapeSql(b.localSeoTitle)}', '${escapeSql(b.localSeoDescription)}', ${b.coordinates.lat}, ${b.coordinates.lng})`
    )
    .join(',\n');

  const articleInserts = articles
    .map(
      (a) =>
        `('${escapeSql(a.id)}', '${escapeSql(a.title)}', '${escapeSql(a.slug)}', '${escapeSql(a.category)}', '${escapeSql(a.publishedDate)}', ${a.readTimeMinutes}, '${escapeSql(a.author)}', '${escapeSql(a.excerpt)}', '${escapeSql(a.content)}')`
    )
    .join(',\n');

  const faqInserts = faqs
    .map(
      (f) =>
        `('${escapeSql(f.id)}', '${escapeSql(f.question)}', '${escapeSql(f.answer)}', '${escapeSql(f.category)}')`
    )
    .join(',\n');

  const leadInserts = leads
    .map(
      (l) =>
        `('${escapeSql(l.id)}', '${escapeSql(l.fullName)}', '${escapeSql(l.companyOrHome)}', '${escapeSql(l.phone)}', '${escapeSql(l.email)}', '${escapeSql(l.city)}', ${l.monthlyBillIdr}, ${l.recommendedKwp}, '${escapeSql(l.systemType)}', ${l.estimatedInvestmentIdr}, '${escapeSql(l.status)}', '${escapeSql(l.notes)}', '${escapeSql(l.createdAt)}')`
    )
    .join(',\n');

  return `-- ============================================================================
-- PRIMA SOLAR ENERGI (PT. PRIMALAYAN CITRA MANDIRI)
-- Full Multi-Page MySQL 8.0 / MariaDB Database Schema & Live CMS Seed Data
-- Menu: Beranda | Tentang Kami | Pelayanan Kami | Kegiatan | Video | Brosur | Kontak Kami
-- Website: https://primasolarenergi.com
-- ============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS \`primasolar_db\`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE \`primasolar_db\`;

-- 1. Tabel Pengaturan Website & Animasi (site_settings)
DROP TABLE IF EXISTS \`site_settings\`;
CREATE TABLE \`site_settings\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`company_name\` VARCHAR(150) NOT NULL,
  \`legal_entity\` VARCHAR(150) NOT NULL,
  \`tagline\` VARCHAR(255) NOT NULL,
  \`hero_title\` TEXT NOT NULL,
  \`hero_subtitle\` TEXT NOT NULL,
  \`about_history\` TEXT NOT NULL,
  \`address\` TEXT NOT NULL,
  \`phone\` VARCHAR(50) NOT NULL,
  \`whatsapp\` VARCHAR(50) NOT NULL,
  \`email\` VARCHAR(120) NOT NULL,
  \`operating_hours\` VARCHAR(180) NOT NULL,
  \`aesi_member_code\` VARCHAR(150) NOT NULL,
  \`iso_certification\` VARCHAR(200) NOT NULL,
  \`animation_intensity\` ENUM('penuh','elegan','hemat') NOT NULL DEFAULT 'penuh',
  \`sun_rays_enabled\` TINYINT(1) NOT NULL DEFAULT 1,
  \`particle_flow_speed\` TINYINT UNSIGNED NOT NULL DEFAULT 2,
  \`default_hour\` TINYINT UNSIGNED NOT NULL DEFAULT 12,
  \`default_weather\` ENUM('cerah','berawan','malam') NOT NULL DEFAULT 'cerah',
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`site_settings\` (
  \`id\`, \`company_name\`, \`legal_entity\`, \`tagline\`, \`hero_title\`, \`hero_subtitle\`,
  \`about_history\`, \`address\`, \`phone\`, \`whatsapp\`, \`email\`,
  \`operating_hours\`, \`aesi_member_code\`, \`iso_certification\`,
  \`animation_intensity\`, \`sun_rays_enabled\`, \`particle_flow_speed\`, \`default_hour\`, \`default_weather\`
) VALUES (
  1,
  '${escapeSql(siteSettings.companyName)}',
  '${escapeSql(siteSettings.legalEntity)}',
  '${escapeSql(siteSettings.tagline)}',
  '${escapeSql(siteSettings.heroTitle)}',
  '${escapeSql(siteSettings.heroSubtitle)}',
  '${escapeSql(siteSettings.aboutHistory)}',
  '${escapeSql(siteSettings.address)}',
  '${escapeSql(siteSettings.phone)}',
  '${escapeSql(siteSettings.whatsapp)}',
  '${escapeSql(siteSettings.email)}',
  '${escapeSql(siteSettings.operatingHours)}',
  '${escapeSql(siteSettings.aesiMemberCode)}',
  '${escapeSql(siteSettings.isoCertification)}',
  '${escapeSql(animationConfig.intensity)}',
  ${animationConfig.sunRaysEnabled ? 1 : 0},
  ${animationConfig.particleFlowSpeed},
  ${animationConfig.defaultHour},
  '${escapeSql(animationConfig.defaultWeather)}'
);

-- 2. Tabel Layanan & Solusi PLTS (solar_services - Halaman Pelayanan Kami)
DROP TABLE IF EXISTS \`solar_services\`;
CREATE TABLE \`solar_services\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`slug\` VARCHAR(60) NOT NULL,
  \`title\` VARCHAR(180) NOT NULL,
  \`subtitle\` VARCHAR(255) NOT NULL,
  \`efficiency_badge\` VARCHAR(120) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`how_it_works_json\` JSON NOT NULL,
  \`ideal_for\` TEXT NOT NULL,
  \`tier1_components_json\` JSON NOT NULL,
  \`warranty_years\` INT NOT NULL DEFAULT 25,
  \`starting_capacity_kwp\` DECIMAL(8,2) NOT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`idx_service_slug\` (\`slug\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`solar_services\` VALUES
${serviceInserts};

-- 3. Tabel Portofolio Proyek Terpasang (portfolio_projects)
DROP TABLE IF EXISTS \`portfolio_projects\`;
CREATE TABLE \`portfolio_projects\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`title\` VARCHAR(200) NOT NULL,
  \`client_type\` ENUM('Residensial','Komersial','Industri') NOT NULL,
  \`city\` VARCHAR(80) NOT NULL,
  \`capacity_kwp\` DECIMAL(10,2) NOT NULL,
  \`system_type\` ENUM('On-Grid','Off-Grid','Hybrid') NOT NULL,
  \`monthly_savings_idr\` BIGINT UNSIGNED NOT NULL,
  \`co2_reduced_ton_year\` DECIMAL(8,2) NOT NULL,
  \`installed_year\` YEAR NOT NULL,
  \`panel_brand\` VARCHAR(120) NOT NULL,
  \`inverter_brand\` VARCHAR(120) NOT NULL,
  \`image_url\` VARCHAR(255) NOT NULL,
  \`summary\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`portfolio_projects\` VALUES
${projectInserts};

-- 4. Tabel Galeri Kegiatan Lapangan (field_activities - Halaman Kegiatan /activity)
DROP TABLE IF EXISTS \`field_activities\`;
CREATE TABLE \`field_activities\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`title\` VARCHAR(220) NOT NULL,
  \`category\` VARCHAR(80) NOT NULL,
  \`location\` VARCHAR(120) NOT NULL,
  \`capacity_kwp\` VARCHAR(80) NOT NULL,
  \`original_asset_code\` VARCHAR(80) NOT NULL,
  \`description\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`field_activities\` VALUES
${activityInserts};

-- 5. Tabel Galeri Video Edukasi & Kampanye (solar_videos - Halaman Video /video)
DROP TABLE IF EXISTS \`solar_videos\`;
CREATE TABLE \`solar_videos\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`title\` VARCHAR(220) NOT NULL,
  \`youtube_embed_url\` VARCHAR(255) NOT NULL,
  \`youtube_id\` VARCHAR(50) NOT NULL,
  \`duration\` VARCHAR(20) NOT NULL,
  \`category\` VARCHAR(80) NOT NULL,
  \`description\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`solar_videos\` VALUES
${videoInserts};

-- 6. Tabel Katalog Brosur & Proposal PDF (solar_brochures - Halaman Brosur /brochure)
DROP TABLE IF EXISTS \`solar_brochures\`;
CREATE TABLE \`solar_brochures\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`code\` VARCHAR(60) NOT NULL,
  \`title\` VARCHAR(220) NOT NULL,
  \`type\` VARCHAR(60) NOT NULL,
  \`file_name\` VARCHAR(180) NOT NULL,
  \`file_size\` VARCHAR(30) NOT NULL,
  \`pages_count\` INT UNSIGNED NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`solar_brochures\` VALUES
${brochureInserts};

-- 7. Tabel Konfigurasi Rumus Kalkulator PLTS (calculator_config)
DROP TABLE IF EXISTS \`calculator_config\`;
CREATE TABLE \`calculator_config\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`pln_tariff_per_kwh\` DECIMAL(10,2) NOT NULL,
  \`price_per_kwp_ongrid\` BIGINT UNSIGNED NOT NULL,
  \`price_per_kwp_hybrid\` BIGINT UNSIGNED NOT NULL,
  \`price_per_kwp_offgrid\` BIGINT UNSIGNED NOT NULL,
  \`panel_watt_peak\` INT UNSIGNED NOT NULL,
  \`panel_area_sqm\` DECIMAL(5,2) NOT NULL,
  \`co2_kg_per_kwh\` DECIMAL(5,2) NOT NULL,
  \`trees_per_ton_co2\` INT UNSIGNED NOT NULL,
  \`system_efficiency_ratio\` DECIMAL(4,2) NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`calculator_config\` VALUES (
  1,
  ${calculatorConfig.plnTariffPerKwh},
  ${calculatorConfig.pricePerKwpOnGrid},
  ${calculatorConfig.pricePerKwpHybrid},
  ${calculatorConfig.pricePerKwpOffGrid},
  ${calculatorConfig.panelWattPeak},
  ${calculatorConfig.panelAreaSqm},
  ${calculatorConfig.co2KgPerKwh},
  ${calculatorConfig.treesPerTonCo2},
  ${calculatorConfig.systemEfficiencyRatio}
);

-- 8. Tabel 15 Cabang Resmi & Optimasi GEO Multi-Kota (geo_branches - Halaman Kontak Kami /contact-us)
DROP TABLE IF EXISTS \`geo_branches\`;
CREATE TABLE \`geo_branches\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`city\` VARCHAR(100) NOT NULL,
  \`province\` VARCHAR(120) NOT NULL,
  \`slug\` VARCHAR(120) NOT NULL,
  \`address\` TEXT NOT NULL,
  \`phone\` VARCHAR(50) NOT NULL,
  \`whatsapp\` VARCHAR(50) NOT NULL,
  \`peak_sun_hours\` DECIMAL(4,2) NOT NULL,
  \`completed_projects_count\` INT UNSIGNED NOT NULL,
  \`total_installed_mw\` DECIMAL(8,2) NOT NULL,
  \`local_seo_title\` VARCHAR(255) NOT NULL,
  \`local_seo_description\` TEXT NOT NULL,
  \`latitude\` DECIMAL(10,6) NOT NULL,
  \`longitude\` DECIMAL(10,6) NOT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`idx_geo_slug\` (\`slug\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`geo_branches\` VALUES
${branchInserts};

-- 9. Tabel Artikel Edukasi & Blog (articles)
DROP TABLE IF EXISTS \`articles\`;
CREATE TABLE \`articles\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`title\` VARCHAR(255) NOT NULL,
  \`slug\` VARCHAR(255) NOT NULL,
  \`category\` VARCHAR(80) NOT NULL,
  \`published_date\` VARCHAR(50) NOT NULL,
  \`read_time_minutes\` INT UNSIGNED NOT NULL,
  \`author\` VARCHAR(120) NOT NULL,
  \`excerpt\` TEXT NOT NULL,
  \`content\` LONGTEXT NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`articles\` VALUES
${articleInserts};

-- 10. Tabel Tanya Jawab Schema FAQ (faqs)
DROP TABLE IF EXISTS \`faqs\`;
CREATE TABLE \`faqs\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`question\` TEXT NOT NULL,
  \`answer\` TEXT NOT NULL,
  \`category\` VARCHAR(80) NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`faqs\` VALUES
${faqInserts};

-- 11. Tabel Prospek & Permintaan Survei (customer_leads)
DROP TABLE IF EXISTS \`customer_leads\`;
CREATE TABLE \`customer_leads\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`full_name\` VARCHAR(150) NOT NULL,
  \`company_or_home\` VARCHAR(180) NOT NULL,
  \`phone\` VARCHAR(50) NOT NULL,
  \`email\` VARCHAR(120) NOT NULL,
  \`city\` VARCHAR(80) NOT NULL,
  \`monthly_bill_idr\` BIGINT UNSIGNED NOT NULL,
  \`recommended_kwp\` DECIMAL(8,2) NOT NULL,
  \`system_type\` VARCHAR(30) NOT NULL,
  \`estimated_investment_idr\` BIGINT UNSIGNED NOT NULL,
  \`status\` VARCHAR(50) NOT NULL DEFAULT 'Baru',
  \`notes\` TEXT,
  \`created_at\` VARCHAR(40) NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`customer_leads\` VALUES
${leadInserts};

-- 12. Tabel Testimoni Pelanggan Bilingual ID/EN (customer_testimonials)
DROP TABLE IF EXISTS \`customer_testimonials\`;
CREATE TABLE \`customer_testimonials\` (
  \`id\` VARCHAR(50) NOT NULL,
  \`client_name\` VARCHAR(150) NOT NULL,
  \`client_role\` VARCHAR(150) NOT NULL,
  \`company_or_residence\` VARCHAR(200) NOT NULL,
  \`sector\` ENUM('Residensial','Komersial','Industri') NOT NULL,
  \`city\` VARCHAR(100) NOT NULL,
  \`system_type\` ENUM('On-Grid','Off-Grid','Hybrid') NOT NULL,
  \`capacity_kwp\` DECIMAL(10,2) NOT NULL,
  \`monthly_savings_idr\` BIGINT UNSIGNED NOT NULL,
  \`savings_percentage\` TINYINT UNSIGNED NOT NULL,
  \`rating\` TINYINT UNSIGNED NOT NULL DEFAULT 5,
  \`installed_year\` VARCHAR(10) NOT NULL,
  \`quote_id\` TEXT NOT NULL,
  \`quote_en\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`customer_testimonials\` VALUES
${testimonialInserts};

-- 13. Tabel Konfigurasi SEO & Generative Engine Optimization (seo_metadata)
DROP TABLE IF EXISTS \`seo_metadata\`;
CREATE TABLE \`seo_metadata\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`meta_title\` VARCHAR(255) NOT NULL,
  \`meta_description\` TEXT NOT NULL,
  \`focus_keywords\` TEXT NOT NULL,
  \`canonical_domain\` VARCHAR(150) NOT NULL,
  \`enable_jsonld_org\` TINYINT(1) NOT NULL DEFAULT 1,
  \`enable_jsonld_faq\` TINYINT(1) NOT NULL DEFAULT 1,
  \`enable_geo_ai_summary\` TINYINT(1) NOT NULL DEFAULT 1,
  \`geo_ai_citation_text\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO \`seo_metadata\` VALUES (
  1,
  '${escapeSql(seoConfig.metaTitle)}',
  '${escapeSql(seoConfig.metaDescription)}',
  '${escapeSql(seoConfig.focusKeywords)}',
  '${escapeSql(seoConfig.canonicalDomain)}',
  ${seoConfig.enableJsonLdOrganization ? 1 : 0},
  ${seoConfig.enableJsonLdFaq ? 1 : 0},
  ${seoConfig.enableGeoAiSummary ? 1 : 0},
  '${escapeSql(seoConfig.geoAiCitationText)}'
);

SET FOREIGN_KEY_CHECKS = 1;
`;
}

export interface PhpFileArtifact {
  filename: string;
  description: string;
  language: 'php' | 'sql';
  code: string;
}

export function generatePhpProjectFiles(state: AppCmsState): PhpFileArtifact[] {
  const sqlCode = generateMySqlSchemaAndSeed(state);

  const dbConfigPhp = `<?php
/**
 * config/database.php
 * Koneksi Database PDO MySQL untuk Website Multi-Halaman Prima Solar Energi
 * Entitas: ${state.siteSettings.legalEntity}
 */

declare(strict_types=1);

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $host = getenv('DB_HOST') ?: '127.0.0.1';
            $db   = getenv('DB_NAME') ?: 'primasolar_db';
            $user = getenv('DB_USER') ?: 'root';
            $pass = getenv('DB_PASS') ?: '';
            $dsn  = "mysql:host={$host};dbname={$db};charset=utf8mb4";

            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];

            self::$instance = new PDO($dsn, $user, $pass, $options);
        }
        return self::$instance;
    }
}
`;

  const routerPagesPhp = `<?php
/**
 * index.php (Multi-Page Router & Controller: /home, /about-us, /our-service, /activity, /video, /brochure, /contact-us)
 * Website Resmi Prima Solar Energi (PT. Primalayan Citra Mandiri)
 */
require_once __DIR__ . '/config/database.php';

$pdo = Database::getConnection();
$settings   = $pdo->query("SELECT * FROM site_settings WHERE id = 1")->fetch();
$seo        = $pdo->query("SELECT * FROM seo_metadata WHERE id = 1")->fetch();
$services   = $pdo->query("SELECT * FROM solar_services ORDER BY starting_capacity_kwp ASC")->fetchAll();
$projects   = $pdo->query("SELECT * FROM portfolio_projects ORDER BY installed_year DESC")->fetchAll();
$activities = $pdo->query("SELECT * FROM field_activities")->fetchAll();
$videos     = $pdo->query("SELECT * FROM solar_videos")->fetchAll();
$brochures  = $pdo->query("SELECT * FROM solar_brochures")->fetchAll();
$branches   = $pdo->query("SELECT * FROM geo_branches")->fetchAll();

$page = $_GET['page'] ?? 'home';
$allowedPages = ['home', 'about-us', 'our-service', 'activity', 'video', 'brochure', 'contact-us'];
if (!in_array($page, $allowedPages, true)) {
    $page = 'home';
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($seo['meta_title']) ?> - <?= ucfirst(str_replace('-', ' ', $page)) ?></title>
    <meta name="description" content="<?= htmlspecialchars($seo['meta_description']) ?>">
    <link rel="canonical" href="<?= htmlspecialchars($seo['canonical_domain']) ?>/<?= htmlspecialchars($page) ?>/">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-900">
    <!-- Navigasi Utama 7 Menu Resmi Prima Solar Energi -->
    <?php include __DIR__ . '/includes/navbar_7_menus.php'; ?>

    <!-- Render Halaman Sesuai Route Aktif dengan Animasi Penuh -->
    <?php include __DIR__ . "/pages/{$page}.php"; ?>

    <?php include __DIR__ . '/includes/footer.php'; ?>
</body>
</html>
`;

  const subpagesPhp = `<?php
/**
 * pages/contact-us.php (beserta about-us.php, our-service.php, activity.php, video.php, brochure.php)
 * Menampilkan Kantor Pusat Mangga Dua Raya & 14 Lokasi Cabang Resmi dari Tabel geo_branches MySQL
 */
?>
<section class="py-16 max-w-7xl mx-auto px-6">
    <h1 class="text-4xl font-extrabold mb-4">Kantor Pusat & 14 Lokasi Cabang Prima Solar Energi</h1>
    <p class="text-slate-600 mb-8"><?= htmlspecialchars($settings['address']) ?> | Telp: <?= htmlspecialchars($settings['phone']) ?> | WA: <?= htmlspecialchars($settings['whatsapp']) ?></p>

    <table class="w-full border-collapse bg-white rounded-2xl overflow-hidden shadow">
        <thead>
            <tr class="bg-slate-900 text-white text-left text-xs uppercase">
                <th class="p-4">No</th>
                <th class="p-4">Lokasi Cabang</th>
                <th class="p-4">No. WhatsApp Resmi</th>
                <th class="p-4">Peak Sun Hours</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($branches as $idx => $b): ?>
            <tr class="border-t border-slate-200">
                <td class="p-4"><?= $idx + 1 ?></td>
                <td class="p-4 font-bold"><?= htmlspecialchars($b['city']) ?></td>
                <td class="p-4 font-mono text-emerald-700 font-bold"><?= htmlspecialchars($b['whatsapp']) ?></td>
                <td class="p-4"><?= htmlspecialchars((string)$b['peak_sun_hours']) ?> Jam/Hari</td>
            </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</section>
`;

  const apiCalculatorPhp = `<?php
/**
 * api/submit_lead.php
 * Endpoint PHP untuk Menghitung ROI PLTS & Menyimpan Prospek (Lead) ke MySQL
 */
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method Not Allowed']);
    exit;
}

$payload = json_decode(file_get_contents('php://input'), true);
$fullName = trim($payload['full_name'] ?? '');
$phone    = trim($payload['phone'] ?? '');
$email    = trim($payload['email'] ?? '');
$city     = trim($payload['city'] ?? 'Jakarta');
$billIdr  = (int)($payload['monthly_bill_idr'] ?? 0);
$sysType  = $payload['system_type'] ?? 'hybrid';

$pdo = Database::getConnection();
$cfg = $pdo->query("SELECT * FROM calculator_config WHERE id = 1")->fetch();

$monthlyKwh = $billIdr / (float)$cfg['pln_tariff_per_kwh'];
$recommendedKwp = round(($monthlyKwh * 0.75) / (30 * 4.5 * (float)$cfg['system_efficiency_ratio']), 2);
$pricePerKwp = $sysType === 'hybrid' ? (int)$cfg['price_per_kwp_hybrid'] : (int)$cfg['price_per_kwp_ongrid'];
$estimatedInvestment = (int)round($recommendedKwp * $pricePerKwp);

$leadId = 'lead-' . time();
$stmt = $pdo->prepare("
    INSERT INTO customer_leads (
        id, full_name, company_or_home, phone, email, city,
        monthly_bill_idr, recommended_kwp, system_type, estimated_investment_idr,
        status, notes, created_at
    ) VALUES (
        :id, :full_name, :company, :phone, :email, :city,
        :bill, :kwp, :sys, :inv, 'Baru', :notes, NOW()
    )
");

$stmt->execute([
    'id'        => $leadId,
    'full_name' => $fullName,
    'company'   => trim($payload['company_or_home'] ?? 'Hunian Pribadi'),
    'phone'     => $phone,
    'email'     => $email,
    'city'      => $city,
    'bill'      => $billIdr,
    'kwp'       => $recommendedKwp,
    'sys'       => $sysType,
    'inv'       => $estimatedInvestment,
    'notes'     => trim($payload['notes'] ?? ''),
]);

$safeName = preg_replace('/[\r\n]+/', ' ', $fullName);
$safeCity = preg_replace('/[\r\n]+/', ' ', $city);
$safeEmail = filter_var($email, FILTER_VALIDATE_EMAIL) ?: 'noreply@primasolarenergi.com';
$mailTo = 'primasolarenergy@datascrip.co.id';
$mailSubject = "[Konsultasi PLTS Website] {$safeName} ({$safeCity})";
$mailBody = "Nama: {$safeName}\nWhatsApp: {$phone}\nEmail: {$safeEmail}\nCabang: {$safeCity}\nSistem: {$sysType}\nEstimasi: {$recommendedKwp} kWp\n";
$mailHeaders = "From: Prima Solar Energi <noreply@primasolarenergi.com>\r\nReply-To: {$safeEmail}\r\nContent-Type: text/plain; charset=UTF-8\r\n";
@mail($mailTo, $mailSubject, $mailBody, $mailHeaders);

echo json_encode([
    'status' => 'success',
    'lead_id' => $leadId,
    'recipient_email' => $mailTo,
    'recommended_kwp' => $recommendedKwp,
    'estimated_investment_idr' => $estimatedInvestment,
]);
`;

  const adminCmsPhp = `<?php
/**
 * admin/dashboard.php
 * Halaman Admin CMS untuk Kontrol 7 Halaman, Animasi Matahari, Kalkulator, Leads & SEO/GEO
 */
session_start();
require_once __DIR__ . '/../config/database.php';

$pdo = Database::getConnection();
$settings = $pdo->query("SELECT * FROM site_settings WHERE id = 1")->fetch();
$leads    = $pdo->query("SELECT * FROM customer_leads ORDER BY created_at DESC")->fetchAll();
?>
<!-- Template Admin CMS Multi-Halaman Prima Solar Energi -->
`;

  return [
    {
      filename: 'database/primasolar_db.sql',
      description: 'Skema 12 Tabel MySQL Lengkap (7 Halaman + 14 Cabang + CMS Seed Data)',
      language: 'sql',
      code: sqlCode
    },
    {
      filename: 'config/database.php',
      description: 'Koneksi PDO MySQL 8+ Singleton dengan Prepared Statements',
      language: 'php',
      code: dbConfigPhp
    },
    {
      filename: 'index.php',
      description: 'Router & Controller 7 Halaman Utama (Beranda s/d Kontak Kami)',
      language: 'php',
      code: routerPagesPhp
    },
    {
      filename: 'pages/contact-us.php',
      description: 'Template Halaman Cabang & 14 Nomor WhatsApp Resmi + Local GEO SEO',
      language: 'php',
      code: subpagesPhp
    },
    {
      filename: 'api/submit_lead.php',
      description: 'Endpoint API PHP Kalkulator PLTS & Penyimpanan Prospek (Leads)',
      language: 'php',
      code: apiCalculatorPhp
    },
    {
      filename: 'admin/dashboard.php',
      description: 'Controller Admin CMS PHP untuk Saklar Animasi, Proyek & SEO',
      language: 'php',
      code: adminCmsPhp
    }
  ];
}
