import { EventRegistrationForm } from "@/components/event-registration-form";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "2026 말모임 송년회",
  description: "12월 31일, 이구동성과 마니또를 함께 즐기는 말모임 송년회.",
};

const program = [
  ["0:00–0:20", "인사와 마니또 뽑기", "서로 인사하고, 오늘 몰래 챙겨줄 마니또를 뽑아요."],
  ["0:20–0:55", "이구동성", "두 가지 선택지 중 하나를 골라 동시에 외쳐요. 가장 많이 통하는 팀은 어디일까요?"],
  ["0:55–1:35", "자유 대화와 마니또 미션", "이야기를 나누며 마니또에게 들키지 않게 작은 미션을 해봐요."],
  ["1:35–2:00", "마니또 공개와 건배", "누가 나를 챙겨줬는지 맞혀보고, 함께 건배하며 한 해를 마무리해요."],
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
          <p>올해 마지막 저녁, 함께 웃고 건배해요.</p>
          <a className={styles.button} href="#program">프로그램 보기 <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className={styles.program} id="program">
        <div>
          <h2>함께하는 두 시간</h2>
          <p>서로의 취향을 맞혀보는 이구동성부터<br />몰래 마음을 전하는 마니또까지.</p>
          <p className={styles.note}>시간은 행사 시작 기준이며 프로그램은 변경될 수 있어요.</p>
        </div>
        <ol className={styles.timeline}>
          {program.map(([time, title, description]) => (
            <li key={time}>
              <span>{time}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.details} id="details">
        <h2>참여 안내</h2>
        <p>시작 시각, 장소, 참가비는 추후 안내 예정이에요. 참가 확정은 별도로 안내합니다.</p>
        <div className={styles.registration}><EventRegistrationForm slug="yearend-2026" /></div>
        <a className={styles.button} href="https://www.instagram.com/cometomalmoim/">말모임 인스타그램 <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
