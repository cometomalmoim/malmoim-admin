import "server-only";
import { createClient } from "@/lib/supabase/server";

export async function getYearEndRegistrations(page: number, size: number) {
  const client = await createClient();
  const offset = (page - 1) * size;
  const { data, count, error } = await client.from("year_end_2026_registrations")
    .select("id,name,phone", { count: "exact" }).order("id").range(offset, offset + size - 1);
  if (error || count === null) throw new Error("Unable to load registrations");
  return { rows: data, count };
}
