import type { Metadata } from "next";
import { YearEndParty } from "./year-end-party";

export const metadata: Metadata = {
  title: "2026 말모임 송년회",
  description: "12월 31일 오후 8시부터 10시까지 함께하는 말모임 송년회.",
  alternates: {
    canonical: "https://malmoim.com/2026yearendparty",
    languages: {
      ko: "https://malmoim.com/2026yearendparty",
      en: "https://malmoim.com/2026yearendparty/en",
    },
  },
};

export default function Page() {
  return <YearEndParty language="ko" />;
}
