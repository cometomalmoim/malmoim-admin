import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminAccess } from "@/lib/auth";
import { getYearEndRegistrations } from "@/lib/year-end-admin";
import { formatYearEndPhone } from "@/lib/year-end-phone";


export default function YearEndAdmin({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <Suspense fallback={<main className="p-8">신청자 명단을 불러오는 중입니다.</main>}><YearEndAdminContent searchParams={searchParams} /></Suspense>;
}

async function YearEndAdminContent({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const access = await getAdminAccess();
  if (access.status === "anonymous") redirect("/login");
  if (access.status !== "admin") return <main className="p-8">관리자 권한이 필요합니다.</main>;
  const requested = Number((await searchParams).page);
  const page = Number.isSafeInteger(requested) && requested > 0 && requested <= 10000 ? requested : 1;
  const size = 50;
  const result = await getYearEndRegistrations(page, size).catch(() => null);
  return <main className="mx-auto max-w-3xl space-y-5 p-6">
    <h1 className="text-2xl font-bold">말모임 송년회 신청자</h1>
    {!result ? <p>명단을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.</p> : <>
      <p>총 신청 인원 <strong>{result.count.toLocaleString("ko-KR")}명</strong></p>
      <a className="inline-block rounded bg-emerald-900 px-4 py-2 text-white" href="/api/admin/year-end/export">엑셀 다운로드</a>
      <table className="w-full text-left"><thead><tr><th className="p-2">이름</th><th className="p-2">연락처</th></tr></thead>
        <tbody>{result.rows.map(row => <tr key={row.id} className="border-t"><td className="p-2">{row.name}</td><td className="p-2">{formatYearEndPhone(row.phone)}</td></tr>)}</tbody>
      </table>
      {!result.rows.length && <p>이 페이지에는 신청자가 없습니다.</p>}
      <nav aria-label="신청자 페이지" className="flex gap-4">
        {page > 1 && <Link href={`?page=${page - 1}`}>이전</Link>}
        {page * size < result.count && <Link href={`?page=${page + 1}`}>다음</Link>}
      </nav>
    </>}
  </main>;
}
