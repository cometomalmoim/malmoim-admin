import { EventRegistrationForm } from "@/components/event-registration-form";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const schedule = [
  ["20:00–20:10", "10"],
  ["20:10–20:30", "20"],
  ["20:30–20:50", "20"],
  ["20:50–21:05", "15"],
  ["21:05–21:30", "25"],
  ["21:30–21:40", "10"],
  ["21:40–21:55", "15"],
  ["21:55–22:00", "5"],
];

export function YearEndParty({ language }: { language: "ko" | "en" }) {
  const english = language === "en";
  const t = (ko: string, en: string) => english ? en : ko;
  return (
    <main className={styles.page} lang={language}>
      <header className={styles.header}>
        <Link href="/" aria-label={t("말모임 홈", "MALMOIM home")}>
          <Image src="/brand/malmoim-logo.png" alt="MALMOIM" width={48} height={48} />
        </Link>
        <nav className={styles.navigation} aria-label={t("행사 메뉴", "Event navigation")}>
          <a href="#details">{t("참여 안내", "Registration")}</a>
          <Link href={english ? "/2026yearendparty" : "/2026yearendparty/en"} hrefLang={english ? "ko" : "en"} lang={english ? "ko" : "en"}>
            {english ? "한국어" : "English"}
          </Link>
        </nav>
      </header>
      <section className={styles.hero} aria-labelledby="party-title">
        <Image
          className={styles.photo}
          src="/events/2026-year-end.webp"
          alt={t("촛불이 켜진 테이블에서 함께 건배하는 사람들", "People raising a toast at a candlelit table")}
          fill
          preload
          sizes="(max-width: 760px) 100vw, 1200px"
        />
        <div className={styles.heroText}>
          <p className={styles.date}><time dateTime="2026-12-31">{t("2026년 12월 31일 목요일", "Thursday, December 31, 2026")}</time></p>
          <h1 id="party-title">{t("말모임", "MALMOIM")}<br />{t("송년회", "Year-End Party")}</h1>
          <p>{t("오후 8시–10시 · 이대 송스8 (변동 가능)", "8–10 PM · Song’s 8, Ewha (venue subject to change)")}</p>
          <a className={styles.button} href="#details">{t("참가 신청", "Sign up")} <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className={styles.program} id="program">
        <h2>{t("함께하는 두 시간", "Two hours together")}</h2>
        <p>{t("팀으로 즐기는 게임과 자유롭게 이야기 나눌 시간을 준비했어요. 한 해를 함께 돌아보며 송년회를 마무리합니다.", "We’ve planned team games and time to mingle. We’ll wrap up by looking back on the year together.")}</p>
        <table className={styles.schedule}>
          <caption>{t("오면 알 수 있어요", "Come and find out!")}</caption>
          <thead>
            <tr><th scope="col">{t("시간", "Time")}</th><th scope="col">{t("프로그램", "Activity")}</th><th scope="col">{t("소요 시간", "Duration")}</th></tr>
          </thead>
          <tbody>
            {schedule.map(([time, duration], index) => (
              <tr key={time}>
                <th scope="row">{time}</th>
                <td><span className={styles.hiddenProgram} data-variant={index % 3} aria-hidden="true" /><span className="sr-only">{t("현장에서 공개", "Revealed at the event")}</span></td>
                <td>{duration}{t("분", " min")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={styles.details} id="details">
        <h2>{t("참여 안내", "Registration")}</h2>
        <p>{t("참가비와 참가 확정은 별도로 안내합니다.", "We’ll share the participation fee and confirm your spot separately.")}</p>
        <div className={styles.registration}><EventRegistrationForm slug="yearend-2026" english={english} /></div>
        <a className={styles.button} href="https://www.instagram.com/cometomalmoim/">{t("말모임 인스타그램", "MALMOIM on Instagram")} <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
