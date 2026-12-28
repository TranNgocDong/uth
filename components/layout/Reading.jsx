import CampusTour from "@/features/campuses/CampusTour";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Detail from "./Detail";
import PortalHero from "./PortalHero";

const illustrations = {
  "dao-tao": "study",
  "nghien-cuu": "research",
  "hop-tac-quoc-te": "global",
  "gioi-thieu": "admission",
  "lich-su": "bridge",
  "su-menh": "research",
  "co-so-vat-chat": "directory",
  "doi-song-sinh-vien": "student",
  "quan-tri": "directory",
  "ban-giam-hieu": "admission",
  "hoi-dong-giao-su": "research",
  "thong-tin-cong-khai": "news",
  "dam-bao-chat-luong": "certificate",
  "chuc-nang-nhiem-vu": "study",
  "hoc-bong": "student",
  "hoc-phi": "study",
  "phu-huynh": "student",
};
const taskLinks = {
  "hoc-phi": ["Ước tính học phí", "#noi-dung"],
  "lich-su": ["Khám phá các mốc", "#moc-lich-su"],
  "nghien-cuu": ["Tra cứu kho tin", "/tin-tuc#kho-tin"],
  "hop-tac-quoc-te": [
    "Chương trình liên kết",
    "/tuyen-sinh?he=quocte#chuong-trinh",
  ],
  "co-so-vat-chat": ["Chỉ đường đến cơ sở", "#chi-duong"],
  "doi-song-sinh-vien": ["Dịch vụ sinh viên", "/sinh-vien"],
  "quan-tri": ["Cơ cấu tổ chức", "/don-vi"],
  "phu-huynh": ["Tra cứu học phí", "/hoc-phi"],
};
export default function Reading({
  index,
  slug,
  section,
  eyebrow,
  title,
  lead,
  action,
  photo,
  alt,
  children,
  sources = [],
  related = [],
}) {
  const press = index === 3 || index === 6;
  const campus = slug === "co-so-vat-chat";
  const cover =
    index === 2 ? "/uth/2.webp" : slug === "hop-tac-quoc-te" ? null : photo;
  const degreeArt = /xây dựng|đường|cầu|công trình|kiến trúc/i.test(title)
    ? "bridge"
    : /máy tính|thông tin|dữ liệu|phần mềm|điện|mạng|trí tuệ/i.test(title)
      ? "services"
      : /vận tải|logistics|hàng hải|kinh tế|quốc tế/i.test(title)
        ? "global"
        : "study";
  const model =
    illustrations[slug] ||
    { 1: degreeArt, 2: "directory", 3: "news", 6: "news" }[index];
  const task = taskLinks[slug];
  const isDegree = index === 1,
    unit = index === 2;
  const [label, link] = action ||
    task || [
      isDegree
        ? "Chi tiết chương trình"
        : unit
          ? "Thông tin liên hệ"
          : press
            ? "Đọc toàn văn"
            : "Xem nội dung",
      unit ? "#lien-he" : "#noi-dung",
    ];
  const Icon = action
    ? ArrowUpRight
    : link.startsWith("#")
      ? ArrowDown
      : ArrowRight;
  const details = sources.filter(
    ([, url], i, a) => url && a.findIndex(([, u]) => u === url) === i,
  );
  const next = related.filter(
    ([, url], i, a) =>
      url && url !== link && a.findIndex(([, u]) => u === url) === i,
  );
  return (
    <Detail index={index} section={section}>
      <PortalHero
        title={title}
        eyebrow={
          unit
            ? section
            : isDegree
              ? [eyebrow, section]
                  .filter((v, i, a) => v && a.indexOf(v) === i)
                  .join(" · ")
              : eyebrow
        }
        compact={!!index}
        model={model}
        photo={cover}
        alt={unit ? "Mặt tiền giảng đường UTH" : alt}
        visual={
          campus ? (
            <div id="hanh-trinh">
              <CampusTour />
            </div>
          ) : null
        }
        lead={press ? null : lead}
      >
        <a
          className="primary"
          href={link}
          target={action ? "_blank" : undefined}
          rel={action ? "noopener noreferrer" : undefined}
        >
          {label}
          <Icon size={17} />
        </a>
        {slug === "dao-tao" ? (
          <Link href="/tuyen-sinh#chuong-trinh">
            Tra ngành học <ArrowRight size={17} />
          </Link>
        ) : (
          details.length > 0 && (
            <a href="#tai-lieu">
              Nguồn và tài liệu <ArrowDown size={16} />
            </a>
          )
        )}
      </PortalHero>
      <section id="noi-dung" className="portal-reading" data-topic={slug}>
        <article>
          {press && lead && <p className="portal-deck">{lead}</p>}
          {photo && !cover && (
            <figure className="portal-figure">
              <img src={photo} alt={alt || ""} loading="lazy" />
              {alt && <figcaption>{alt}</figcaption>}
            </figure>
          )}
          {children}
          {details.length > 0 && (
            <section id="tai-lieu" className="portal-sources">
              <h2>Nguồn và tài liệu</h2>
              {details.map(([label, url]) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </section>
          )}
        </article>
        {next.length > 0 && (
          <aside className="portal-next">
            <h2>
              {press
                ? "Bài liên quan"
                : isDegree
                  ? "Ngành và tuyển sinh"
                  : "Xem thêm"}
            </h2>
            {next.map(([label, url]) => (
              <Link key={url} href={url}>
                {label}
                <ArrowRight size={17} />
              </Link>
            ))}
          </aside>
        )}
      </section>
    </Detail>
  );
}
