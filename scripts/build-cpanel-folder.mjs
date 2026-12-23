import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build as esbuild } from 'esbuild';

const ROOT_DIR = process.cwd();
const OUTPUT_FOLDER = path.join(ROOT_DIR, 'cpanel-ready');
const OLD_DOWNLOADS_ZIP = path.join(ROOT_DIR, 'public', 'downloads', 'primasolar-cpanel-ready.zip');

const REFERENCED_AISTUDIO_ASSETS = new Set([
  'CANON_AUTHORISED_DISTRIBUTOR_1_1_RGB_f5b4a9ee.png',
  'Logo_Lenovo_207e2c84.jpg',
  'Logo_ASUS_6d4c800b.jpg',
  'Logo_MSI_bd3df1cd.jpg',
  'Trina_Solar_logo.svg_a4f99a06.webp',
  'sungrow-logo-1024x133_3228f145.webp',
  'longi_924edb38.png'
]);

async function buildCpanelFolder() {
  const stagingRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'primasolar-cpanel-folder-'));
  const pkgDir = path.join(stagingRoot, 'cpanel-ready');
  // Use public_web/ (never dist/) so export tools / gitignore never exclude the compiled frontend
  const webOutDir = path.join(pkgDir, 'public_web');
  fs.mkdirSync(pkgDir, { recursive: true });

  try {
    if (fs.existsSync(OLD_DOWNLOADS_ZIP)) {
      fs.rmSync(OLD_DOWNLOADS_ZIP, { force: true });
    }

    // 1. Build Vite frontend directly into clean staging public_web/
    execFileSync(
      path.join(ROOT_DIR, 'node_modules', '.bin', 'vite'),
      ['build', '--outDir', webOutDir, '--emptyOutDir'],
      { cwd: ROOT_DIR, stdio: 'inherit' }
    );

    // Prune unreferenced uploaded chat screenshots & any nested zip inside public_web/downloads
    const aistudioAssetsDir = path.join(webOutDir, 'assets', 'aistudio');
    if (fs.existsSync(aistudioAssetsDir)) {
      for (const file of fs.readdirSync(aistudioAssetsDir)) {
        if (!REFERENCED_AISTUDIO_ASSETS.has(file)) {
          fs.rmSync(path.join(aistudioAssetsDir, file), { force: true });
        }
      }
    }
    const nestedZip = path.join(webOutDir, 'downloads', 'primasolar-cpanel-ready.zip');
    if (fs.existsSync(nestedZip)) {
      fs.rmSync(nestedZip, { force: true });
    }

    // 2. Compile server.ts -> standalone server.mjs (compatible with Node 18/20/22, zero TS needed)
    await esbuild({
      entryPoints: [path.join(ROOT_DIR, 'server.ts')],
      bundle: true,
      platform: 'node',
      format: 'esm',
      target: 'node18',
      packages: 'external',
      outfile: path.join(pkgDir, 'server.mjs')
    });

    // 3. Minimal runtime-only package.json (zero vite/esbuild/typescript conflicts)
    const rootPkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
    const cpanelPkg = {
      name: 'prima-solar-energi-cpanel',
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: {
        start: 'node server.mjs'
      },
      dependencies: {
        dotenv: rootPkg.dependencies?.dotenv || '^17.2.3',
        express: rootPkg.dependencies?.express || '^4.21.2',
        mysql2: rootPkg.dependencies?.mysql2 || '^3.27.0',
        nodemailer: rootPkg.dependencies?.nodemailer || '^10.6.7'
      }
    };
    fs.writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify(cpanelPkg, null, 2) + '\n');

    // 4. Copy .env.example (+ visible env.example.txt) & generate .gitignore + database SQL schema
    fs.copyFileSync(path.join(ROOT_DIR, '.env.example'), path.join(pkgDir, '.env.example'));
    fs.copyFileSync(path.join(ROOT_DIR, '.env.example'), path.join(pkgDir, 'env.example.txt'));
    fs.writeFileSync(
      path.join(pkgDir, '.gitignore'),
      ['node_modules/', '.env', '.env.local', 'tmp/', '*.log', ''].join('\n')
    );

    const dbOutDir = path.join(pkgDir, 'database');
    fs.mkdirSync(dbOutDir, { recursive: true });
    fs.copyFileSync(
      path.join(ROOT_DIR, 'database', 'primasolar_mysql_setup.sql'),
      path.join(dbOutDir, 'primasolar_mysql_setup.sql')
    );

    // 5. Concise Indonesian deployment guide inside folder
    fs.writeFileSync(
      path.join(pkgDir, 'CARA_DEPLOY_CPANEL.txt'),
      [
        'PANDUAN DEPLOY PRIMA SOLAR ENERGI DI CPANEL (FOLDER SIAP UPLOAD - TANPA ZIP)',
        '================================================================================',
        '',
        'Seluruh isi folder `cpanel-ready/` sudah ter-compile dan siap di-upload langsung',
        'tanpa perlu file ZIP dan tanpa perlu menjalankan build / terminal di cPanel.',
        '',
        '1. Buat database & user MySQL di menu "MySQL Databases" cPanel (beri All Privileges).',
        '   (Opsional: import database/primasolar_mysql_setup.sql via phpMyAdmin, atau',
        '   server akan membuat tabelnya otomatis saat pertama kali dijalankan.)',
        '',
        '2. Upload langsung seluruh isi folder `cpanel-ready/` ini ke folder aplikasi Anda di cPanel',
        '   (contoh: /home/primasolar/primalayansolarenergi) menggunakan File Manager atau FTP/FileZilla.',
        '   Pastikan struktur di dalam folder aplikasi Anda berisi:',
        '   - server.mjs',
        '   - package.json',
        '   - env.example.txt (dan .env.example jika Show Hidden Files aktif)',
        '   - database/primasolar_mysql_setup.sql',
        '   - public_web/ (berisi index.html & seluruh aset hasil compile website)',
        '',
        '3. Buka menu "Setup Node.js App" di cPanel:',
        '   - Node.js version         : pilih 20.x atau 22.x',
        '   - Application mode        : Production',
        '   - Application root        : primalayansolarenergi',
        '   - Application URL         : pilih domain Anda',
        '   - Application startup file: server.mjs',
        '',
        '4. Tambahkan Environment Variables di halaman Setup Node.js App (lihat contoh di env.example.txt):',
        '   DB_HOST=localhost',
        '   DB_PORT=3306',
        '   DB_NAME=nama_database_cpanel_anda',
        '   DB_USER=nama_user_mysql_anda',
        '   DB_PASS=password_mysql_anda',
        '   CONTACT_RECIPIENT_EMAIL=primasolarenergy@datascrip.co.id',
        '   (Biarkan ADMIN_PASSWORD kosong agar password admin dapat diubah langsung',
        '    dari Admin Panel dan tersimpan permanen di database MySQL.)',
        '   (Tambahkan SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM untuk kirim email.)',
        '',
        '5. Klik "Create" / "Save", klik "Run NPM Install" (hanya 4 paket ringan, ~5 detik),',
        '   lalu klik "Restart". TIDAK perlu klik Run JS script: build!',
        '',
        '6. Akses Admin CMS (Tersembunyi dari menu publik):',
        '   - Buka langsung URL: https://domainanda.com/admin',
        '   - Username standar : adminprimalayan',
        '   - Password standar : adminprimalayan123',
        '   - Segera ubah username/password di menu "Keamanan & Password" dalam Admin CMS.',
        ''
      ].join('\n')
    );

    // 6. Replace workspace cpanel-ready/ atomically
    if (fs.existsSync(OUTPUT_FOLDER)) {
      fs.rmSync(OUTPUT_FOLDER, { recursive: true, force: true });
    }
    fs.cpSync(pkgDir, OUTPUT_FOLDER, { recursive: true });

    console.log(`Generated uncompressed cPanel-ready folder at ${OUTPUT_FOLDER}`);
  } finally {
    fs.rmSync(stagingRoot, { recursive: true, force: true });
  }
}

buildCpanelFolder().catch((err) => {
  console.error('Failed to build cPanel ready folder:', err);
  process.exit(1);
});
