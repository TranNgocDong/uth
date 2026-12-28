"use client";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";

const rates = [
  { name: "Chuẩn", price: 515000 },
  { name: "Tiên tiến", price: 1120000 },
  { name: "Chương trình tiếng Anh", language: "Việt", price: 980000 },
  { name: "Chương trình tiếng Anh", language: "Anh", price: 1500000 },
];
const vnd = (n) => n.toLocaleString("vi-VN") + " đ";
const whole = (value) => /^\d+$/.test(value) && Number(value) > 0;

export function Tuition() {
  const [plan, select] = useState(rates[0]);
  const [credits, input] = useState("15");
  const [extra, setExtra] = useState(null);
  const paired =
    plan.language &&
    rates.find((r) => r.language && r.language !== plan.language);
  const combined = paired && extra !== null;
  const total =
    Number(credits) * plan.price +
    (combined ? Number(extra) * paired.price : 0);
  const valid =
    whole(credits) &&
    (!combined || whole(extra)) &&
    Number.isSafeInteger(total);

  function changePlan(next) {
    select(next);
    setExtra(null);
  }

  return (
    <section className="fee-tool" aria-labelledby="fee-heading">
      <div className="fee-title">
        <h2 id="fee-heading">Ước tính học phí</h2>
        <button
          type="button"
          onClick={() => {
            changePlan(rates[0]);
            input("15");
          }}
        >
          <RotateCcw size={15} aria-hidden="true" /> Đặt lại
        </button>
      </div>
      <fieldset>
        <legend>Chương trình và đơn giá mỗi tín chỉ</legend>
        <div className="fee-options">
          {rates.map((r) => (
            <button
              key={r.price}
              type="button"
              aria-pressed={plan === r}
              onClick={() => changePlan(r)}
            >
              <span>{r.name}</span>
              {r.language && <small>Học phần tiếng {r.language}</small>}
              <b>{vnd(r.price)}</b>
              {plan === r && <Check size={17} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="fee-inputs">
        <div>
          <label htmlFor="credit-count">
            Số tín chỉ{plan.language && " học bằng tiếng " + plan.language}
          </label>
          <div className="fee-step">
            <input
              id="credit-count"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              aria-invalid={!whole(credits)}
              value={credits}
              onChange={(e) => input(e.target.value)}
            />
            {[12, 15, 18].map((amount) => (
              <button
                key={amount}
                type="button"
                aria-label={amount + " tín chỉ"}
                aria-pressed={Number(credits) === amount}
                onClick={() => input(String(amount))}
              >
                {amount}
              </button>
            ))}
          </div>
          {paired && (
            <label className="fee-combine">
              <input
                type="checkbox"
                checked={combined}
                onChange={(e) => setExtra(e.target.checked ? "" : null)}
              />
              Tính thêm học phần tiếng {paired.language}
            </label>
          )}
          {combined && (
            <label>
              Số tín chỉ học bằng tiếng {paired.language}
              <input
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                aria-invalid={!whole(extra)}
                value={extra}
                onChange={(e) => setExtra(e.target.value)}
              />
            </label>
          )}
        </div>
        <output aria-live="polite" aria-atomic="true">
          <span>Học phí tạm tính</span>
          {valid ? (
            <>
              <strong key={total}>{vnd(total)}</strong>
              <span>
                {Number(credits)} × {vnd(plan.price)}
                {combined && " + " + Number(extra) + " × " + vnd(paired.price)}
              </span>
            </>
          ) : (
            <span>
              {Number.isSafeInteger(total)
                ? "Nhập số tín chỉ nguyên dương cho mỗi nhóm."
                : "Kiểm tra lại số tín chỉ."}
            </span>
          )}
        </output>
      </div>
      <p>Đơn giá ban đầu cho khóa 2026. Kết quả chưa gồm các khoản thu khác.</p>
    </section>
  );
}
