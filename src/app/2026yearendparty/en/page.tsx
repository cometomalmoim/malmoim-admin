import type { Metadata } from "next";
import { YearEndParty } from "../year-end-party";

export const metadata: Metadata = {
  title: "2026 MALMOIM Year-End Party",
  description: "Celebrate the end of the year with MALMOIM on December 31, from 8 to 10 PM.",
  alternates: {
    canonical: "https://malmoim.com/2026yearendparty/en",
    languages: {
      ko: "https://malmoim.com/2026yearendparty",
      en: "https://malmoim.com/2026yearendparty/en",
    },
  },
};

export default function Page() {
  return <YearEndParty language="en" />;
}
