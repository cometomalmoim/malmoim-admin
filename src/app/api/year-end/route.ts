import { createPublicClient } from "@/lib/supabase/public";

function reply(message: string, status: number) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let name: string;
  let phone: string;
  try {
    const raw = await request.text();
    if (raw.length > 1024) return reply("입력 내용을 확인해주세요.", 413);
    const data = JSON.parse(raw);
    name = typeof data?.name === "string" ? data.name.trim() : "";
    phone = typeof data?.phone === "string" ? data.phone.replace(/[ -]/g, "") : "";
  } catch {
    return reply("입력 내용을 확인해주세요.", 400);
  }
  if (!name || [...name].length > 80 || /[\x00-\x1f\x7f]/.test(name) || !/^01[016789]\d{7,8}$/.test(phone)) {
    return reply("이름과 휴대전화 번호를 확인해주세요.", 400);
  }
  try {
    const { data, error } = await createPublicClient().rpc("register_year_end_2026", {
      p_name: name, p_phone: phone,
    });
    if (!error && data === "accepted") return reply("참가 신청이 접수됐어요. 장소는 추후 안내드릴게요.", 200);
    if (data === "closed") return reply("참가 신청이 마감됐어요.", 409);
    if (data === "invalid") return reply("이름과 휴대전화 번호를 확인해주세요.", 400);
  } catch {
    // Keep infrastructure errors and submitted values out of the response.
  }
  return reply("지금은 접수할 수 없어요. 잠시 후 다시 시도해주세요.", 503);
}
