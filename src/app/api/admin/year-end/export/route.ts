import { getAdminAccess } from "@/lib/auth";
import { textWorkbook } from "@/lib/applicant-export";
import { getYearEndRegistrations } from "@/lib/year-end-admin";
import { formatYearEndPhone } from "@/lib/year-end-phone";

const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const fail = (message: string, status: number) => Response.json({ message }, { status, headers });

export async function GET() {
  if ((await getAdminAccess()).status !== "admin") return fail("관리자 권한이 필요합니다.", 403);
  try {
    const size = 500;
    const first = await getYearEndRegistrations(1, size);
    const rows = [...first.rows];
    for (let page = 2; (page - 1) * size < first.count; page++) {
      const next = await getYearEndRegistrations(page, size);
      rows.push(...next.rows);
    }
    if (rows.length !== first.count) return fail("명단이 변경됐습니다. 다시 다운로드해주세요.", 409);
    const workbook = textWorkbook([["이름", 28], ["연락처", 24]], rows.map(row => [row.name, formatYearEndPhone(row.phone)]));
    return new Response(Buffer.from(workbook), { headers: {
      ...headers,
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="malmoim-year-end-2026.xlsx"',
    } });
  } catch {
    return fail("엑셀 다운로드에 실패했습니다. 다시 시도해주세요.", 503);
  }
}
