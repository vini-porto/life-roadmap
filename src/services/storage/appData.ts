import type { CheckIn, Objective, Trait } from "@/types";
import { readJsonFile, writeJsonFile } from "./fileStorage";

const DATA_FILE = "app-data.json";

export interface AppData {
  traits: Trait[];
  objectives: Objective[];
  checkIns: CheckIn[];
}

const EMPTY_APP_DATA: AppData = {
  traits: [],
  objectives: [],
  checkIns: [],
};

export async function loadAppData(): Promise<AppData> {
  return readJsonFile<AppData>(DATA_FILE, EMPTY_APP_DATA);
}

export async function saveAppData(data: AppData): Promise<void> {
  await writeJsonFile<AppData>(DATA_FILE, data);
}
