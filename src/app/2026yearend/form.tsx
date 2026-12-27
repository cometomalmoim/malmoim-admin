"use client";

import { useState, type FormEvent } from "react";
import { formatYearEndPhone } from "@/lib/year-end-phone";
import styles from "./year-end.module.css";

export function YearEndForm() {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"ready" | "sending" | "done" | "error">("ready");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const values = new FormData(event.currentTarget);
    setState("sending");
    setMessage("");
    try {
      const response = await fetch("/api/year-end", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: values.get("name"), phone: values.get("phone") }),
      });
      const result = await response.json();
      setMessage(result.message);
      setState(response.ok ? "done" : "error");
      if (response.ok) setPhone("");
    } catch {
      setMessage("연결을 확인하고 다시 시도해주세요.");
      setState("error");
    }
  }

  if (state === "done") return <div className={styles.success} role="status">
    <span aria-hidden="true">✓</span><h2>신청 완료</h2><p>{message}</p>
  </div>;

  return <form id="registration" className={styles.form} onSubmit={submit}>
    <h2>참가 신청</h2>
    <label htmlFor="year-end-name">이름</label>
    <input id="year-end-name" name="name" autoComplete="name" maxLength={80} required placeholder="이름을 입력해주세요" />
    <label htmlFor="year-end-phone">연락처</label>
    <input id="year-end-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national"
      value={phone} onChange={(event) => setPhone(formatYearEndPhone(event.target.value))}
      pattern="01[016789]-[0-9]{3,4}-[0-9]{4}" required placeholder="010-0000-0000" />
    <p className={styles.notice}>이름과 연락처는 참가 확인 및 행사 안내에 사용됩니다. <a href="/privacy">개인정보처리방침</a></p>
    <button disabled={state === "sending"} type="submit">{state === "sending" ? "접수 중…" : "참가 신청하기"}<span aria-hidden="true">↗</span></button>
    {state === "error" && <p role="alert" className={styles.error}>{message}</p>}
  </form>;
}
