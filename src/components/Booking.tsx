import { useState, type FormEvent } from "react";
import { Phone } from "lucide-react";
import { CLINIC, HOURS, SERVICES, telLink, waLink } from "../config";
import { algiersNow } from "../hooks/useClinicStatus";
import { WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

const STEPS = [
  { title: "أرسل طلبك", text: "املأ الاستمارة أو اتصل بنا هاتفياً." },
  { title: "نؤكد الموعد", text: "نتفق معك على اليوم والساعة المناسبين." },
  { title: "ابتسم", text: "تفضل إلى العيادة واترك الباقي علينا." },
];

const field =
  "mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3.5 text-base outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export default function Booking({ service, onService }: { service: string; onService: (s: string) => void }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState("صباحاً");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sentLink, setSentLink] = useState("");

  const validateDate = (value: string) => {
    if (!value) return "";
    const now = algiersNow();
    if (value < now.date) return "هذا التاريخ قد مضى، اختر يوماً آخر.";
    if (HOURS.closedDays.includes(new Date(`${value}T12:00:00`).getDay()))
      return "العيادة مغلقة يوم الجمعة، اختر يوماً آخر.";
    if (value === now.date && now.minutes >= HOURS.close) return "انتهى دوام اليوم، اختر يوماً آخر.";
    return "";
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = !name.trim() ? "اكتب اسمك من فضلك." : validateDate(date);
    setError(problem);
    if (problem) return;

    const lines = [
      "السلام عليكم، أريد حجز موعد في عيادة HAPPY TEETH.",
      `الاسم: ${name.trim()}`,
      `الخدمة: ${service}`,
      date && `التاريخ المفضل: ${date}`,
      `الفترة: ${period}`,
      note.trim() && `ملاحظة: ${note.trim()}`,
    ].filter(Boolean);

    const link = waLink(lines.join("\n"));
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking" className="relative overflow-hidden bg-blush/60 py-24">
      <div className="dots absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal>
            <p className="font-semibold text-brand">Rendez-vous</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">احجز موعدك بسهولة</h2>
            <p className="mt-4 leading-8 text-ink/65">
              عند الضغط على الزر سيفتح واتساب برسالة جاهزة فيها معلوماتك، وما عليك إلا إرسالها.
            </p>
          </Reveal>

          <ol className="mt-10">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 140} className="relative flex gap-4 pb-8">
                  {i < STEPS.length - 1 && <span className="absolute top-12 right-6 bottom-0 w-0.5 bg-brand/25" />}
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-bold text-white shadow-lg shadow-brand/30">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="text-ink/60">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <a
              href={telLink}
              className="flex items-center gap-4 rounded-3xl bg-ink p-5 text-white transition hover:-translate-y-1"
            >
              <span className="grid size-12 place-items-center rounded-full bg-brand">
                <Phone className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-white/60">تفضّل الاتصال؟</span>
                <span className="ltr block text-right font-display text-2xl font-bold">{CLINIC.phoneDisplay}</span>
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form
            onSubmit={submit}
            noValidate
            className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-wine/10 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block font-semibold sm:col-span-2">
                الاسم الكامل
                <input
                  className={field}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="اكتب اسمك"
                  autoComplete="name"
                />
              </label>
              <label className="block font-semibold sm:col-span-2">
                الخدمة المطلوبة
                <select className={field} value={service} onChange={(e) => onService(e.target.value)}>
                  {SERVICES.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                </select>
              </label>
              <label className="block min-w-0 font-semibold">
                اليوم المفضل
                <input
                  type="date"
                  className={field}
                  value={date}
                  min={algiersNow().date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setError(validateDate(e.target.value));
                  }}
                />
              </label>
              <fieldset>
                <legend className="font-semibold">الفترة</legend>
                <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl border border-ink/10 bg-paper p-1">
                  {["صباحاً", "مساءً"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPeriod(p)}
                      aria-pressed={period === p}
                      className={`rounded-xl py-2.5 font-medium transition ${
                        period === p ? "bg-ink text-white" : "hover:bg-white"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="block font-semibold sm:col-span-2">
                ملاحظة <span className="font-normal text-stone">(اختياري)</span>
                <textarea
                  className={`${field} resize-none`}
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="مثلاً: ألم في الضرس منذ يومين"
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-blush px-4 py-3 font-medium text-brand-dark">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#1f9d55] py-4 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#188247] hover:shadow-xl"
            >
              <WhatsAppIcon className="size-6" />
              إرسال الطلب عبر واتساب
            </button>

            {sentLink && !error && (
              <p className="mt-4 text-center text-sm text-ink/60">
                لم يفتح واتساب؟{" "}
                <a href={sentLink} target="_blank" rel="noreferrer" className="font-semibold text-brand underline">
                  اضغط هنا
                </a>
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
