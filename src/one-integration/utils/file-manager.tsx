import JSZip from 'jszip';
export enum Type {
  FILE,
  DIRECTORY,
  DUMMY,
}

interface CommonProps {
  id: string;
  type: Type;
  name: string;
  parentId: string | undefined;
  depth: number;
}

export interface File extends CommonProps {
  content: string;
}

export interface Directory extends CommonProps {
  files: File[];
  dirs: Directory[];
}

export async function buildFileTreeFromZip(zip: JSZip): Promise<Directory> {
  const rootDir: Directory = {
    id: '0',
    name: 'root',
    parentId: undefined,
    type: Type.DIRECTORY,
    depth: 0,
    dirs: [],
    files: [],
  };

  const cache = new Map<string, Directory | File>();

  for (const filePath of Object.keys(zip.files)) {
    const fileDetail = zip.files[filePath];
    const pathParts = filePath.split('/').filter(Boolean);
    let currentPath = '';
    let parentId = '0';

    for (const part of pathParts) {
      const index = pathParts.indexOf(part);
      currentPath += part + (index < pathParts.length - 1 ? '/' : '');
      const isFile = index === pathParts.length - 1 && !fileDetail.dir;

      if (isFile) {
        const content = await fileDetail.async('string');
        const file: File = {
          id: currentPath,
          name: part,
          parentId: parentId,
          type: Type.FILE,
          depth: 0,
          content: fileDetail.dir ? '' : content,
        };
        cache.set(file.id, file);
      } else {
        if (!cache.has(currentPath)) {
          const dir: Directory = {
            id: currentPath,
            name: part,
            parentId: parentId,
            type: Type.DIRECTORY,
            depth: 0,
            dirs: [],
            files: [],
          };
          cache.set(dir.id, dir);
        }
        parentId = currentPath;
      }
    }
  }

  cache.forEach((value) => {
    if (value.parentId === '0') {
      if (value.type === Type.DIRECTORY) rootDir.dirs.push(value as Directory);
      else rootDir.files.push(value as File);
    } else {
      const parentDir = cache.get(value.parentId as string) as Directory;
      if (value.type === Type.DIRECTORY) parentDir.dirs.push(value as Directory);
      else parentDir.files.push(value as File);
    }
  });

  getDepth(rootDir, 0);
  return rootDir;
}

function getDepth(rootDir: Directory, curDepth: number) {
  rootDir.files.forEach((file) => {
    file.depth = curDepth + 1;
  });
  rootDir.dirs.forEach((dir) => {
    dir.depth = curDepth + 1;
    getDepth(dir, curDepth + 1);
  });
}

export function findFileByName(rootDir: Directory, filename: string): File | undefined {
  let targetFile: File | undefined = undefined;

  function findFile(rootDir: Directory, filename: string) {
    rootDir.files.forEach((file) => {
      if (file.name === filename) {
        targetFile = file;
        return;
      }
    });
    rootDir.dirs.forEach((dir) => {
      findFile(dir, filename);
    });
  }

  findFile(rootDir, filename);
  return targetFile;
}

export function sortDir(l: Directory, r: Directory) {
  return l.name.localeCompare(r.name);
}

export function sortFile(l: File, r: File) {
  return l.name.localeCompare(r.name);
}
