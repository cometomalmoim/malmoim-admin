import type { Metadata } from "next";
import { YearEndForm } from "./form";
import styles from "./year-end.module.css";

export const metadata: Metadata = {
  title: "말모임 송년회 | 참가 신청",
  description: "12월 31일 목요일 저녁 7시 30분, 말모임 송년회에 함께해요.",
};

export default function YearEndPage() {
  return <main className={styles.page}>
    <div className={styles.top}><a href="/">말모임 <span>MALMOIM</span></a><span>2026 YEAR-END PARTY</span></div>
    <div className={styles.layout}>
      <section className={styles.hero} aria-labelledby="party-title">
        <div className={styles.heroText}>
          <p>12.31 THU</p><h1 id="party-title">말모임<br />송년회</h1>
          <span>올해의 마지막 밤, 말모임에서 만나요.</span>
          <a className={styles.heroCta} href="#registration">참가 신청 ↗</a>
        </div>
      </section>
      <section className={styles.details} aria-label="행사 안내 및 신청">
        <dl className={styles.schedule}>
          <div><dt>일시</dt><dd>2026년 12월 31일 (목)<br /><strong>19:30–21:30</strong></dd></div>
          <div><dt>장소</dt><dd>미정 · 추후 공지</dd></div>
          <div><dt>뒤풀이</dt><dd>21:30부터 · 자율 참여</dd></div>
        </dl>
        <YearEndForm />
      </section>
    </div>
  </main>;
}
