import topics from "../topics.json";
import Reading from "../ui/Reading";
import { Tuition } from "../ui/Tuition";
import { addresses, services } from "../content";
import { notFound } from "next/navigation";
const actions = {
  "dao-tao": ["Mở cổng Đào tạo", services[2][1]],
  "hoc-bong": ["Mở cổng đăng ký học bổng", services[3][1]],
  "hoi-dong-giao-su": ["Tra hồ sơ tại UTH", services[5][1]],
};
const photos = {
  "gioi-thieu": ["7.webp", "Khuôn viên UTH"],
  "lich-su": ["1.webp", "Tư liệu lễ khai giảng của trường"],
  "su-menh": ["3.webp", "Sinh viên thực hành trên hệ thống mô phỏng hàng hải"],
  "co-so-vat-chat": ["6.webp", "Một góc cơ sở đào tạo của UTH"],
  "dao-tao": ["4.webp", "Giờ thực hành của sinh viên UTH"],
  "nghien-cuu": ["lab.avif", "Hoạt động tại phòng mô phỏng đường sắt"],
  "hop-tac-quoc-te": [
    "uth-korea.webp",
    "Buổi làm việc của UTH với Tổng Lãnh sự quán Hàn Quốc",
  ],
  "doi-song-sinh-vien": [
    "uth-students.webp",
    "Sinh viên trong ngày khai mạc giải bóng đá UTH",
  ],
};
const related = {
  "gioi-thieu": ["lich-su", "su-menh", "co-so-vat-chat", "doi-song-sinh-vien"],
  "lich-su": ["gioi-thieu", "su-menh", "quan-tri"],
  "su-menh": ["gioi-thieu", "dao-tao", "nghien-cuu"],
  "co-so-vat-chat": ["dao-tao", "doi-song-sinh-vien", "phu-huynh"],
  "doi-song-sinh-vien": ["hoc-bong", "co-so-vat-chat", "dao-tao"],
  "dao-tao": ["hoc-phi", "hoc-bong", "hop-tac-quoc-te"],
  "nghien-cuu": ["dao-tao", "hop-tac-quoc-te", "co-so-vat-chat"],
  "hop-tac-quoc-te": ["dao-tao", "nghien-cuu", "doi-song-sinh-vien"],
  "quan-tri": [
    "thong-tin-cong-khai",
    "dam-bao-chat-luong",
    "chuc-nang-nhiem-vu",
    "ban-giam-hieu",
    "hoi-dong-giao-su",
  ],
  "ban-giam-hieu": ["quan-tri", "chuc-nang-nhiem-vu", "hop-tac-quoc-te"],
  "hoi-dong-giao-su": ["nghien-cuu", "quan-tri", "thong-tin-cong-khai"],
  "thong-tin-cong-khai": ["quan-tri", "dam-bao-chat-luong", "phu-huynh"],
  "dam-bao-chat-luong": ["quan-tri", "dao-tao", "thong-tin-cong-khai"],
  "chuc-nang-nhiem-vu": ["gioi-thieu", "quan-tri", "ban-giam-hieu"],
  "hoc-bong": ["hoc-phi", "phu-huynh", "doi-song-sinh-vien"],
  "hoc-phi": ["hoc-bong", "phu-huynh", "dao-tao"],
  "phu-huynh": ["hoc-phi", "hoc-bong", "co-so-vat-chat"],
};
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(topics).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: topics[slug]?.title + " | UTH" };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const topic = topics[slug];
  if (!topic || !Object.hasOwn(topics, slug)) notFound();
  const [image, alt] = photos[slug] || [];
  return (
    <Reading
      slug={slug}
      action={actions[slug]}
      section={topic.title}
      title={topic.title}
      lead={topic.lead}
      photo={image && "/uth/" + image}
      alt={alt}
      sources={topic.sources}
      related={[
        ...(slug === "lich-su"
          ? [
              ["Xem dòng thời gian", "/#topic-03"],
              ["UTH tại AMFUF 2026", "/tin-tuc/29682"],
            ]
          : []),
        ["Tra ngành và điểm chuẩn", "/tuyen-sinh"],
        ...(related[slug] || []).map((s) => [topics[s].title, "/" + s]),
        ["Danh bạ đơn vị", "/don-vi"],
        ["Hướng dẫn sinh viên", "/dich-vu#huong-dan"],
      ]}
    >
      {slug === "hoc-phi" && <Tuition />}
      {topic.sections.map(({ heading, text }) => (
        <div key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </div>
      ))}
      {slug === "co-so-vat-chat" && (
        <div className="campuses" id="chi-duong">
          <h2>Chỉ đường đến các cơ sở</h2>
          {addresses.map((address, i) => (
            <a
              key={address}
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(
                  i === 5
                    ? "Cơ sở thực hành UTH, xã Bình An, Đồng Nai"
                    : address,
                )
              }
              rel="noopener noreferrer"
              target="_blank"
            >
              {address} ↗
            </a>
          ))}
        </div>
      )}
    </Reading>
  );
}
