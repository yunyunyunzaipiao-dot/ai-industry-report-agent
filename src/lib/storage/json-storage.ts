import { promises as fs } from "fs";
import path from "path";
import type { ResearchReport, ReportStorage, ReportListItem } from "@/lib/types";

const REPORTS_DIR = path.join(process.cwd(), "data", "reports");

async function ensureDir(): Promise<void> {
  await fs.mkdir(REPORTS_DIR, { recursive: true });
}

function filePath(id: string): string {
  return path.join(REPORTS_DIR, `${id}.json`);
}

export class JsonReportStorage implements ReportStorage {
  async save(report: ResearchReport): Promise<void> {
    await ensureDir();
    await fs.writeFile(filePath(report.id), JSON.stringify(report, null, 2), "utf-8");
  }

  async getById(id: string): Promise<ResearchReport | null> {
    try {
      const data = await fs.readFile(filePath(id), "utf-8");
      return JSON.parse(data) as ResearchReport;
    } catch {
      return null;
    }
  }

  async list(): Promise<ReportListItem[]> {
    await ensureDir();
    const files = await fs.readdir(REPORTS_DIR).catch(() => []);
    const reports = await Promise.all(
      files
        .filter((f) => f.endsWith(".json"))
        .map(async (f): Promise<ReportListItem | null> => {
          const id = f.replace(".json", "");
          const report = await this.getById(id);
          if (!report) return null;
          return {
            id: report.id,
            status: report.status,
            generatedAt: report.generatedAt,
            config: {
              title: report.config.title,
              researchQuestion: report.config.researchQuestion,
              dataMode: report.config.dataMode,
              createdAt: report.config.createdAt,
            },
          };
        })
    );
    return reports.filter((r): r is ReportListItem => r !== null);
  }

  async delete(id: string): Promise<void> {
    try {
      await fs.unlink(filePath(id));
    } catch {
      // ignore if not found
    }
  }
}
