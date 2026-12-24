"use client";
import { useState } from "react";
const rates = [
  ["Chuẩn", 515000],
  ["Tiên tiến", 1120000],
  ["Chương trình tiếng Anh · học phần tiếng Việt", 980000],
  ["Chương trình tiếng Anh · học phần tiếng Anh", 1500000],
];
const vnd = (n) => n.toLocaleString("vi-VN") + " đ";
export function Tuition() {
  const [rate, select] = useState(rates[0][1]),
    [credits, input] = useState("15");
  const valid =
    Number.isSafeInteger(+credits) &&
    credits > 0 &&
    Number.isSafeInteger(credits * rate);
  return (
    <div className="tuition">
      <h2>Ước tính học phí</h2>
      <label>
        Chương trình và loại học phần
        <select
          className="field"
          value={rate}
          onChange={(e) => select(Number(e.target.value))}
        >
          {rates.map(([label, value]) => (
            <option value={value} key={label}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Số tín chỉ
        <input
          type="number"
          min={1}
          step={1}
          className="field"
          value={credits}
          onChange={(e) => input(e.target.value)}
        />
      </label>
      <output aria-live="polite">
        {valid ? (
          <>
            {credits} tín chỉ × {vnd(rate)}
            <strong>{vnd(credits * rate)}</strong>
          </>
        ) : (
          "Nhập số tín chỉ nguyên dương."
        )}
      </output>
      <p>
        Tạm tính theo một đơn giá cho khóa 2026, chưa gồm các khoản khác. Nếu
        học phần có đơn giá khác nhau, hãy tính riêng từng nhóm.
      </p>
    </div>
  );
}
