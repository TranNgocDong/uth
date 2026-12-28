"use client";
import { useState } from "react";
import Link from "next/link";
import { portal } from "@/config/endpoints";
import { normalize } from "@/utils/text";

export function QuickSearch({ entries }) {
  const [query, setQuery] = useState("");
  const term = normalize(query);
  const words = term.split(" ");
  const results = term
    ? entries
        .filter(([name, , keywords]) => {
          const text = normalize([name, keywords].join(" "));
          return words.every((word) => text.includes(word));
        })
        .sort(
          ([a], [b]) =>
            Number(normalize(b).includes(term)) -
            Number(normalize(a).includes(term)),
        )
    : [
        ["Cổng sinh viên", portal],
        ["Tuyển sinh 2026", "/tuyen-sinh"],
        ["Hướng dẫn sinh viên", "/dich-vu#huong-dan"],
        ["Danh bạ 31 đơn vị", "/don-vi"],
        ["Thông báo mới", "/thong-bao"],
      ];
  return (
    <>
      <input
        autoFocus
        type="search"
        className="field"
        placeholder="Tìm ngành học, dịch vụ, đơn vị, tin tức…"
        aria-label="Tìm kiếm thông tin"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && results.length)
            e.currentTarget.nextElementSibling.querySelector("a")?.click();
        }}
      />
      <div className={query ? "results" : "choices"}>
        {results.length
          ? results.map(([n, u]) => (
              <Link key={n + u} prefetch={false} href={u}>
                {n}
              </Link>
            ))
          : "Không tìm thấy kết quả phù hợp."}
      </div>
    </>
  );
}
