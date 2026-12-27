"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useServices } from "./useServices";
import { matches, servicePaths } from "../records";
import { services } from "../content";
import { Icon } from "./Navigation";
import { CatalogSearch, CatalogTally } from "./CatalogTools";
import catalog from "./catalog.json";
import "./catalog-pages.css";
import "./tasks.css";

const all = catalog.cards.map(([icon, title, text, groups, target]) => ({
  icon,
  title,
  text,
  groups: groups.split(" "),
  href: typeof target === "number" ? servicePaths[target] : target,
}));

const studentTasks = [
  [
    "menu_book",
    "Đăng ký học phần",
    "Chọn môn và kiểm tra lịch học",
    "/huong-dan#hoc-phan",
  ],
  [
    "calculate",
    "Học phí và thanh toán",
    "Xem các khoản thu và cách nộp",
    "/huong-dan#hoc-phi",
  ],
  ["school", "Học bổng", "Điều kiện và hồ sơ đăng ký", "/hoc-bong"],
  [
    "local_library",
    "Thư viện số",
    "Tìm tài liệu và giáo trình",
    "/huong-dan#thu-vien",
  ],
  [
    "description",
    "Giấy xác nhận",
    "Hướng dẫn đăng ký giấy tờ",
    "/huong-dan#giay-to",
  ],
  [
    "badge",
    "Thẻ sinh viên",
    "Thẻ điện tử và cập nhật ảnh",
    "/huong-dan#the-sinh-vien",
  ],
  [
    "support_agent",
    "Hỗ trợ nghiệp vụ",
    "Gửi yêu cầu đến trường",
    services[8][1],
  ],
  ["campaign", "Thông báo", "Thông tin học vụ và sự kiện", "/thong-bao"],
  ["grid_view", "Dịch vụ trực tuyến", "Xem tất cả dịch vụ của UTH", "/dich-vu"],
].map(([icon, title, text, href]) => ({ icon, title, text, href }));

export function Services({ student = false }) {
  const [query, search] = useState("");
  const [group, choose, frame] = useServices();
  const entries = student ? studentTasks : all;
  const shown = entries.map(
    ({ title, text, groups }) =>
      (student || !group || groups.includes(catalog.groups[group][0])) &&
      matches(query, title, text),
  );
  const count = shown.filter(Boolean).length;
  const clear = () => {
    search("");
    choose(0);
  };
  return (
    <section
      id={student ? "hoc-vu" : "hub-services"}
      className="uth-index v2-tasks"
    >
      <div id="tien-ich">
        <div className="catalog-heading">
          <h2 className="font-headline">
            {student ? "Học vụ và hỗ trợ" : "Tìm dịch vụ"}
          </h2>
          {!student && (
            <div
              role="group"
              aria-label="Lọc dịch vụ theo nhóm người dùng"
              className="catalog-modes"
            >
              {catalog.groups.map(([code, label], i) => (
                <button
                  key={code}
                  aria-pressed={group === i}
                  onClick={() => choose(i)}
                >
                  {i === group && (
                    <span
                      className="filter-ink"
                      data-flip-id="active-service"
                      aria-hidden="true"
                    />
                  )}
                  {i ? label : "Tất cả"}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="catalog-controls">
          <CatalogSearch
            label={
              student
                ? "Tìm thủ tục, học bổng, học phí…"
                : "Tìm theo tên dịch vụ"
            }
            term={query}
            update={search}
          />
        </div>
        <CatalogTally clear={clear} filtered={query || group}>
          {count} {student ? "mục" : "dịch vụ"}
        </CatalogTally>
      </div>
      <div className="v2-task-grid" ref={frame}>
        {entries.map(({ icon, title, text, href }, i) => (
          <div
            key={icon}
            className="service-slot"
            data-out={shown[i] ? undefined : ""}
            inert={!shown[i]}
          >
            <Link href={href} prefetch={false} className="service-card">
              <span className="wash" aria-hidden="true" />
              <span className="task-symbol">
                <Icon>{icon}</Icon>
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span className="service-icons">
                <ArrowUpRight size={19} aria-hidden="true" />
              </span>
            </Link>
          </div>
        ))}
        {!count && (
          <p className="v2-no-match">
            Không tìm thấy kết quả.{" "}
            <button className="underline" onClick={clear}>
              Xóa bộ lọc
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
