import {
  BaseDirectory,
  exists,
  mkdir,
  readTextFile,
  writeTextFile,
} from "@tauri-apps/plugin-fs";

const APP_DATA_DIR = "life-roadmap";

async function ensureAppDataDir(): Promise<void> {
  const dirExists = await exists(APP_DATA_DIR, {
    baseDir: BaseDirectory.AppData,
  });
  if (!dirExists) {
    await mkdir(APP_DATA_DIR, {
      baseDir: BaseDirectory.AppData,
      recursive: true,
    });
  }
}

function resolvePath(fileName: string): string {
  return `${APP_DATA_DIR}/${fileName}`;
}

export async function readJsonFile<T>(
  fileName: string,
  fallback: T,
): Promise<T> {
  await ensureAppDataDir();
  const path = resolvePath(fileName);
  const fileExists = await exists(path, { baseDir: BaseDirectory.AppData });
  if (!fileExists) {
    return fallback;
  }
  const contents = await readTextFile(path, {
    baseDir: BaseDirectory.AppData,
  });
  return JSON.parse(contents) as T;
}

export async function writeJsonFile<T>(
  fileName: string,
  data: T,
): Promise<void> {
  await ensureAppDataDir();
  const path = resolvePath(fileName);
  await writeTextFile(path, JSON.stringify(data, null, 2), {
    baseDir: BaseDirectory.AppData,
  });
}
