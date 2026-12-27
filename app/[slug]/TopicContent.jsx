import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { courses } from "../courses";
import topics from "../topics.json";
import { campuses } from "../ui/campuses";
import { Tuition } from "../ui/Tuition";
import { CourseGroups, Milestones, Reports } from "../ui/TopicExplorers";
import "./topics.css";

// Curated examples link directly to the corresponding entry in the admissions catalog.
const fields = [
  ["Công trình", "bridge", ["UTHKGT01D", "UTHKGT02D", "UTHKXD01A"]],
  ["Cơ khí", "study", ["UTHCCK01A", "UTHKOT01A", "UTHKCK03A"]],
  ["Công nghệ số", "services", ["UTHKDL01A", "UTHMMT01A", "UTHUIT05A"]],
  ["Logistics", "global", ["UTHLOG01A", "UTHKHH05A", "UTHKMT02A"]],
  ["Hàng hải", "research", ["UTHKHH03D", "UTHKTT01D", "UTHKHH04D"]],
].map(([name, model, codes]) => ({
  name,
  model,
  items: codes.map((code) => {
    const match = courses.find((item) => item.code === code);
    return { code, name: match.name, slug: match.slug };
  }),
}));

function Directions({ sections }) {
  return (
    <section
      className="campus-places"
      id="chi-duong"
      aria-labelledby="directions-title"
    >
      <h2 id="directions-title">Chỉ đường đến các cơ sở</h2>
      <ul>
        {campuses.map(({ name, address, href }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <MapPin size={19} aria-hidden="true" />
              <span>
                <b>{name}</b>
                {address}
              </span>
              <span className="map-out">Google Maps</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <Explanations sections={sections} />
    </section>
  );
}

// Keep the action immediately next to the explanation that points to it.
const sectionLinks = {
  "quan-tri": [
    ["Tìm đơn vị", "/don-vi"],
    ["Tra báo cáo", "/thong-tin-cong-khai"],
    ["Tìm hiểu quy trình", "/dam-bao-chat-luong"],
  ],
  "phu-huynh": [
    ["Tính học phí", "/hoc-phi"],
    ["Kết quả Học kỳ doanh nghiệp", topics["phu-huynh"].sources[1][1]],
    ["Báo cáo việc làm năm 2025", topics["phu-huynh"].sources[2][1]],
    ["Soạn câu hỏi tuyển sinh", "/hoi-tuyen-sinh"],
  ],
  "hoc-bong": [
    ["Chính sách học bổng", topics["hoc-bong"].sources[0][1]],
    null,
    ["Hướng dẫn đăng ký", "/dich-vu#hoc-bong"],
    ["Tiếp sức đến trường", topics["hoc-bong"].sources[2][1]],
  ],
  "doi-song-sinh-vien": [
    ["Hướng dẫn dùng thẻ", "/dich-vu#the-sinh-vien"],
    ["Giải bóng đá sinh viên UTH", "/tin-tuc/29534"],
    ["Nghiên cứu tại UTH", "/nghien-cuu"],
  ],
  "dao-tao": [
    ["Tính học phí", "/hoc-phi"],
    null,
    ["Các chương trình sau đại học", "/tuyen-sinh?he=saudaihoc#chuong-trinh"],
  ],
};

function More({ link }) {
  if (!link) return null;
  const [text, href] = link;
  return href.startsWith("/") ? (
    <Link className="topic-action" href={href}>
      {text} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  ) : (
    <a
      className="topic-action"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {text} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Explanations({ sections, slug }) {
  return (
    <div className="topic-questions">
      {sections.map(({ heading, text }, i) => (
        <details key={heading} open={i === 0 && !!slug && slug !== "hoc-phi"}>
          <summary>
            {heading}
            <Plus size={18} aria-hidden="true" />
          </summary>
          <div>
            <p>{text}</p>
            <More link={sectionLinks[slug]?.[i]} />
          </div>
        </details>
      ))}
    </div>
  );
}

const images = {
  "gioi-thieu": [
    "/uth/3.webp",
    "Thực hành trên buồng lái mô phỏng hàng hải tại UTH",
  ],
  "su-menh": [
    "/uth/4.webp",
    "Sinh viên thực hành trong phòng thí nghiệm của trường",
  ],
  "nghien-cuu": [
    "/uth3.webp",
    "Sinh viên UTH nhận giải thưởng nghiên cứu khoa học Euréka 2026",
  ],
  "ban-giam-hieu": [
    "/news/29695.webp",
    "Đại diện UTH và Đại học Giao thông vận tải Liên bang Nga ký ý định thư hợp tác",
  ],
  "doi-song-sinh-vien": [
    "/news/29693.webp",
    "Chung kết cuộc thi Tìm kiếm tài năng MC UTH 2026",
  ],
};

export default function TopicContent({ slug }) {
  const { sections, sources } = topics[slug];
  if (slug === "lich-su") return <Milestones sections={sections} />;
  if (slug === "co-so-vat-chat") return <Directions sections={sections} />;
  if (slug === "thong-tin-cong-khai") {
    return (
      <Reports
        sections={sections}
        archiveUrl={sources[0][1]}
        employmentUrl={topics["phu-huynh"].sources[2][1]}
      />
    );
  }
  if (["phu-huynh", "hoc-phi", "hoc-bong"].includes(slug)) {
    return (
      <>
        {slug === "hoc-phi" && <Tuition />}
        <Explanations sections={sections} slug={slug} />
      </>
    );
  }

  const [image, caption] = images[slug] || [];
  return (
    <>
      {slug === "dao-tao" && <CourseGroups groups={fields} />}
      {slug === "hoi-dong-giao-su" && (
        <section className="council-files">
          <h2>Hồ sơ và kết quả xét tại trường</h2>
          <div className="topic-choices">
            <More link={["Năm 2025", sources[1][1]]} />
            <More link={["Năm 2024", sources[2][1]]} />
            <More link={["Các năm trước", sources[0][1]]} />
          </div>
        </section>
      )}
      {sections.map(({ heading, text }, i) => (
        <section className="topic-chapter" key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
          <More link={sectionLinks[slug]?.[i]} />
          {image && i === 0 && (
            <figure>
              <img src={image} alt={caption} loading="lazy" decoding="async" />
              <figcaption>{caption}</figcaption>
            </figure>
          )}
        </section>
      ))}
    </>
  );
}
