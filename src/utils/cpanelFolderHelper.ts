import fs from 'node:fs';
import path from 'node:path';

export interface CpanelFolderFileEntry {
  relativePath: string;
  sizeBytes: number;
}

export function listCpanelFolderFiles(rootDir: string): CpanelFolderFileEntry[] {
  if (!rootDir || !fs.existsSync(rootDir)) {
    return [];
  }

  const stat = fs.statSync(rootDir);
  if (!stat.isDirectory()) {
    return [];
  }

  const entries: CpanelFolderFileEntry[] = [];

  const walk = (currentDir: string) => {
    const dirents = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const dirent of dirents) {
      if (dirent.name === 'node_modules') continue;
      const fullPath = path.join(currentDir, dirent.name);
      if (dirent.isDirectory()) {
        walk(fullPath);
      } else if (dirent.isFile()) {
        const fileStat = fs.statSync(fullPath);
        const rel = path.relative(rootDir, fullPath).split(path.sep).join('/');
        entries.push({
          relativePath: rel,
          sizeBytes: fileStat.size
        });
      }
    }
  };

  walk(rootDir);
  entries.sort((a, b) => a.relativePath.localeCompare(b.relativePath));
  return entries;
}

export function resolveSafeCpanelFilePath(rootDir: string, requestedRelativePath: string): string | null {
  const cleaned = requestedRelativePath.trim().replace(/^\/+/, '');
  if (!cleaned || cleaned.includes('\0')) {
    return null;
  }

  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleaned);

  if (
    resolvedTarget !== resolvedRoot &&
    !resolvedTarget.startsWith(`${resolvedRoot}${path.sep}`)
  ) {
    return null;
  }

  if (!fs.existsSync(resolvedTarget) || !fs.statSync(resolvedTarget).isFile()) {
    return null;
  }

  return resolvedTarget;
}
