import StoryTitle from "./StoryTitle";
import { ArrowRight } from "lucide-react";

const milestones = [
  {
    year: "1988",
    title: "Khóa sinh viên đầu tiên",
    text: "Năm học 1988–1989, 20 cán bộ và giảng viên tại trung tâm đào tạo ở TP.HCM đón 253 sinh viên đầu tiên.",
    image: "/uth/1.webp",
    caption: "Tư liệu lễ khai giảng của trường",
  },
  {
    year: "1991",
    title: "Phân hiệu Đại học Hàng hải",
    text: "Ngày 20/8/1991, Trung tâm Đại học Hàng hải phía Nam trở thành phân hiệu trực thuộc Trường Đại học Hàng hải.",
    image: "/news/29530.webp",
    caption: "Minh họa · Đoàn UTH tại xưởng đóng tàu, 2026",
  },
  {
    year: "2001",
    title: "Thành lập trường",
    text: "Ngày 26/4/2001, Trường Đại học Giao thông vận tải TP.HCM được thành lập trên cơ sở Phân hiệu Đại học Hàng hải.",
    image: "/uth/2.webp",
    caption: "Mặt tiền giảng đường UTH ngày nay",
  },
  {
    year: "2013",
    title: "Huân chương Độc lập",
    text: "Năm 2013, nhân dịp kỷ niệm 25 năm hình thành và phát triển, trường đón nhận Huân chương Độc lập hạng Ba.",
    image: "/uth/7.webp",
    caption: "Khuôn viên UTH ngày nay",
  },
  {
    year: "2026",
    title: "Kết nối hàng hải châu Á",
    text: "Tại Hải Phòng, UTH nhận cờ đăng cai Diễn đàn các trường đại học hàng hải và thủy sản châu Á năm 2027.",
    image: "/news/29682.webp",
    caption: "Đại diện UTH tại lễ bế mạc AMFUF 2026",
  },
];

export function History({ mobile = false }) {
  return (
    <article
      className="history"
      id={mobile ? "m-topic-03" : "topic-03"}
      aria-label="Lịch sử hình thành UTH"
    >
      <div className="story-photo history-stage">
        <div className="history-watermark" aria-hidden="true">
          {milestones[0].year}
        </div>
        <div className="history-wheel">
          {milestones.map(({ year, image, caption }) => (
            <button
              type="button"
              key={year}
              tabIndex={-1}
              className="history-print"
              aria-label={"Xem mốc " + year}
            >
              <img
                src={image}
                alt={caption}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span>{caption}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="story-copy history-story">
        <h2 className="sr-only">Lịch sử hình thành UTH</h2>
        <div className="history-years" role="group" aria-label="Chọn năm">
          {milestones.map(({ year }, i) => (
            <button key={year} type="button" aria-pressed={i === 0}>
              {year}
            </button>
          ))}
        </div>
        <div className="history-events" aria-live="polite" aria-atomic="true">
          {milestones.map(({ year, title, text, image, caption }) => (
            <div className="history-event" key={year}>
              <figure>
                <img src={image} alt={caption} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
              <div>
                <time>{year}</time>
                <StoryTitle as="h3" lines={[title]} />
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <a className="history-more" href="/lich-su">
          Xem lịch sử trường <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
