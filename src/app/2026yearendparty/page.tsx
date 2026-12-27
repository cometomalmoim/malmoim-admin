import { EventRegistrationForm } from "@/components/event-registration-form";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "2026 말모임 송년회",
  description: "12월 31일 오후 8시부터 10시까지 함께하는 말모임 송년회.",
};

const schedule = [
  ["20:00–20:10", "10분"],
  ["20:10–20:30", "20분"],
  ["20:30–20:50", "20분"],
  ["20:50–21:05", "15분"],
  ["21:05–21:30", "25분"],
  ["21:30–21:40", "10분"],
  ["21:40–21:55", "15분"],
  ["21:55–22:00", "5분"],
];

export default function YearEndParty() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" aria-label="말모임 홈">
          <Image src="/brand/malmoim-logo.png" alt="말모임" width={48} height={48} />
        </Link>
        <a href="#details">참여 안내</a>
      </header>
      <section className={styles.hero} aria-labelledby="party-title">
        <Image
          className={styles.photo}
          src="/events/2026-year-end.webp"
          alt="촛불이 켜진 테이블에서 함께 건배하는 사람들"
          fill
          preload
          sizes="(max-width: 760px) 100vw, 1200px"
        />
        <div className={styles.heroText}>
          <p className={styles.date}><time dateTime="2026-12-31">2026년 12월 31일 목요일</time></p>
          <h1 id="party-title">말모임<br />송년회</h1>
          <p>오후 8시–10시 · 이대 송스8 (변동 가능)</p>
          <a className={styles.button} href="#details">참가 신청 <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className={styles.program} id="program">
        <h2>함께하는 두 시간</h2>
        <p>팀으로 즐기는 게임과 자유롭게 이야기 나눌 시간을 준비했어요. 한 해를 함께 돌아보며 송년회를 마무리합니다.</p>
        <table className={styles.schedule}>
          <caption>오면 알 수 있어요</caption>
          <thead>
            <tr><th scope="col">시간</th><th scope="col">프로그램</th><th scope="col">소요 시간</th></tr>
          </thead>
          <tbody>
            {schedule.map(([time, duration], index) => (
              <tr key={time}>
                <th scope="row">{time}</th>
                <td><span className={styles.hiddenProgram} data-variant={index % 3} aria-hidden="true" /><span className="sr-only">현장에서 공개</span></td>
                <td>{duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={styles.details} id="details">
        <h2>참여 안내</h2>
        <p>참가비와 참가 확정은 별도로 안내합니다.</p>
        <div className={styles.registration}><EventRegistrationForm slug="yearend-2026" /></div>
        <a className={styles.button} href="https://www.instagram.com/cometomalmoim/">말모임 인스타그램 <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
