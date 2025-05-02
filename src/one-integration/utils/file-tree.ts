import JSZip from 'jszip';

export class File {
  name: string;
  data: string;

  constructor(name: string, data: string) {
    this.name = name;
    this.data = data;
  }
}

export class Directory {
  name: string;
  directories: Map<string, Directory>;
  files: Map<string, File>;

  constructor(name: string) {
    this.name = name;
    this.directories = new Map();
    this.files = new Map();
  }

  getDirectory(name: string): Directory | undefined {
    return this.directories.get(name);
  }

  addDirectory(dir: Directory): void {
    this.directories.set(dir.name, dir);
  }

  addFile(file: File): void {
    this.files.set(file.name, file);
  }
}

export async function buildTree(zip: JSZip): Promise<Directory> {
  let root: Directory | null = null;

  zip.forEach(async (relativePath, zipEntry) => {
    if (!zipEntry.dir) {
      const pathParts = relativePath.split('/');
      let currentDir: Directory;
      if (!root) {
        root = new Directory(pathParts[0]);
        currentDir = root;
      } else {
        currentDir = root;
      }
      for (let i = 1; i < pathParts.length - 1; i++) {
        const part = pathParts[i];
        let foundDir = currentDir.getDirectory(part);
        if (!foundDir) {
          foundDir = new Directory(part);
          currentDir.addDirectory(foundDir);
        }
        currentDir = foundDir;
      }
      const entry = await zipEntry.async('string');
      const file = new File(pathParts[pathParts.length - 1], entry);
      currentDir.addFile(file);
    }
  });

  if (!root) {
    throw new Error('Zip file is empty');
  }

  return root;
}
