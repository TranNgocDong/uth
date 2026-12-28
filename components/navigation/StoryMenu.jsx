"use client";
import {
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Search as SearchIcon,
} from "lucide-react";
import { portal } from "@/config/endpoints";

const topics = [
  ["01", "Thương hiệu"],
  ["02", "Con người UTH"],
  ["03", "Lịch sử hình thành"],
  ["04", "Đào tạo"],
  ["05", "Khoa học và công nghệ"],
  ["06", "Hợp tác quốc tế"],
  ["07", "Đời sống sinh viên"],
  ["08", "Cơ sở vật chất"],
  ["09", "Cổng thông tin"],
];
const mobileTopics = [
  ...topics.slice(0, 3),
  ["04", "Đào tạo và công nghệ"],
  ["06", "Quốc tế và sinh viên"],
  topics[7],
  topics[8],
];
export function StoryMenu({ mobile, active }) {
  return (
    <>
      <div className="story-tools">
        <button type="button" data-open-search="">
          <SearchIcon size={17} />
          Tìm kiếm
        </button>
        <button type="button" data-film="">
          <CirclePlay size={17} />
          Xem phim
        </button>
        <a href="https://ut.edu.vn/en/" aria-label="English version">
          VI / EN
        </a>
      </div>
      <nav aria-label="Chủ đề giới thiệu" className="story-links">
        {(mobile ? mobileTopics : topics).map(([id, label]) => {
          const target = "topic-" + id;
          return (
            <a
              key={id}
              href={"#" + target}
              aria-current={active === target ? "step" : undefined}
            >
              {label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
      <div className="story-shortcuts">
        <a href="/hub" data-launch-hub="" className="experience-start">
          Cổng thông tin <ArrowRight size={17} />
        </a>
        <a href={portal} target="_blank" rel="noopener noreferrer">
          Cổng sinh viên <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
