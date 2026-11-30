"use client";
import { useSyncExternalStore } from "react";
import { Tx } from "./Tx";

const subscribe = (notify: () => void) => {
  const id = setInterval(notify, 15000);
  return () => clearInterval(id);
};
const hello: Record<string, [string, string]> = {
  morning: ["Good morning", "সুপ্রভাত"],
  afternoon: ["Good afternoon", "শুভ দুপুর"],
  evening: ["Good evening", "শুভ সন্ধ্যা"],
  night: ["Hello, night owl", "রাত জাগছেন?"],
};
// Bangla names the part of day instead of AM/PM: [hour it ends, name].
const dayPeriods: [number, string][] = [[4, "রাত"], [6, "ভোর"], [12, "সকাল"], [15, "দুপুর"], [18, "বিকেল"], [20, "সন্ধ্যা"]];
function snapshot() {
  const now = new Date();
  const h = now.getHours();
  const part = h < 5 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "night";
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(now);
  const bnTime = new Intl.DateTimeFormat("bn-BD", { hour: "numeric", minute: "2-digit", hourCycle: "h12", timeZone: "Asia/Dhaka" })
    .formatToParts(now)
    .filter((p) => p.type !== "dayPeriod")
    .map((p) => p.value)
    .join("")
    .trim();
  const dhaka = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Dhaka" }).format(now));
  const period = dayPeriods.find(([until]) => dhaka < until)?.[1] ?? "রাত";
  return `${part}|${time}|${period} ${bnTime}`;
}

/** Greets by the visitor's own time of day and shows the time in Dhaka. Hidden (but space reserved) until mounted. */
export function LocalTime() {
  const value = useSyncExternalStore(subscribe, snapshot, () => "");
  const [part, time, bnTime] = (value || "evening|12:00 PM|দুপুর ১২:০০").split("|");
  const [en, bn] = hello[part];
  return (
    <span className="local-time" data-ready={value ? "" : undefined}>
      <Tx en={`${en} · ${time} in Dhaka`} bn={`${bn} · ঢাকায় এখন ${bnTime}`} />
    </span>
  );
}
