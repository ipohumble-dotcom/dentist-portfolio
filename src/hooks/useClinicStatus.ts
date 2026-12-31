import { useEffect, useState } from "react";
import { HOURS } from "../config";

const DAY_NAMES = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** التاريخ والوقت الحاليان بتوقيت الجزائر، أياً كان توقيت جهاز الزائر */
export function algiersNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Algiers",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: WEEKDAYS.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    date: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

function computeStatus() {
  const { day, minutes } = algiersNow();
  const workingToday = !HOURS.closedDays.includes(day);
  const isOpen = workingToday && minutes >= HOURS.open && minutes < HOURS.close;

  let detail: string;
  if (isOpen) {
    detail = `يغلق على الساعة ${formatTime(HOURS.close)}`;
  } else if (workingToday && minutes < HOURS.open) {
    detail = `يفتح اليوم على الساعة ${formatTime(HOURS.open)}`;
  } else {
    let offset = 1;
    while (HOURS.closedDays.includes((day + offset) % 7)) offset++;
    const when = offset === 1 ? "غداً" : `يوم ${DAY_NAMES[(day + offset) % 7]}`;
    detail = `يفتح ${when} على الساعة ${formatTime(HOURS.open)}`;
  }

  return { isOpen, detail, day };
}

export function useClinicStatus() {
  const [status, setStatus] = useState(computeStatus);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(computeStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
