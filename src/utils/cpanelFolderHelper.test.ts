import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { listCpanelFolderFiles, resolveSafeCpanelFilePath } from './cpanelFolderHelper';

test('listCpanelFolderFiles lists files recursively with forward-slash relative paths and ignores node_modules', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpanel-helper-'));
  try {
    fs.mkdirSync(path.join(tmpDir, 'dist', 'assets'), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, 'database'), { recursive: true });
    fs.mkdirSync(path.join(tmpDir, 'node_modules', 'express'), { recursive: true });

    fs.writeFileSync(path.join(tmpDir, 'server.mjs'), 'console.log("ok");\n');
    fs.writeFileSync(path.join(tmpDir, '.env.example'), 'DB_HOST=localhost\n');
    fs.writeFileSync(path.join(tmpDir, 'database', 'primasolar_mysql_setup.sql'), 'CREATE TABLE x;\n');
    fs.writeFileSync(path.join(tmpDir, 'dist', 'index.html'), '<html></html>\n');
    fs.writeFileSync(path.join(tmpDir, 'dist', 'assets', 'app.js'), 'export {};\n');
    fs.writeFileSync(path.join(tmpDir, 'node_modules', 'express', 'index.js'), 'module.exports={};\n');

    const files = listCpanelFolderFiles(tmpDir);
    assert.deepEqual(
      files.map((f) => f.relativePath),
      [
        '.env.example',
        'database/primasolar_mysql_setup.sql',
        'dist/assets/app.js',
        'dist/index.html',
        'server.mjs'
      ]
    );
    assert.ok(files.every((f) => f.sizeBytes > 0));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('listCpanelFolderFiles returns empty array for missing directory', () => {
  assert.deepEqual(listCpanelFolderFiles('/tmp/definitely-missing-cpanel-dir-99999'), []);
});

test('resolveSafeCpanelFilePath resolves valid files and blocks path traversal', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cpanel-safe-'));
  const outsideFile = path.join(os.tmpdir(), `outside-secret-${Date.now()}.txt`);
  try {
    fs.mkdirSync(path.join(tmpDir, 'dist'), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, 'dist', 'index.html'), '<h1>ok</h1>');
    fs.writeFileSync(outsideFile, 'secret');

    const resolved = resolveSafeCpanelFilePath(tmpDir, 'dist/index.html');
    assert.equal(resolved, path.join(tmpDir, 'dist', 'index.html'));

    assert.equal(resolveSafeCpanelFilePath(tmpDir, '../' + path.basename(outsideFile)), null);
    assert.equal(resolveSafeCpanelFilePath(tmpDir, 'dist/../../etc/passwd'), null);
    assert.equal(resolveSafeCpanelFilePath(tmpDir, ''), null);
    assert.equal(resolveSafeCpanelFilePath(tmpDir, 'dist'), null);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    fs.rmSync(outsideFile, { force: true });
  }
});
