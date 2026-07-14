import type { ResearchReport, ReportStorage } from "@/lib/types";

let instance: ReportStorage | null = null;

export function getReportStorage(): ReportStorage {
  if (!instance) {
    const { JsonReportStorage } = require("./json-storage");
    instance = new JsonReportStorage();
  }
  return instance!;
}
