import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PortalHero from "../ui/PortalHero";
import Detail from "../ui/Detail";
import { portal, services } from "../content";

export const metadata = {
  title: "Sinh viên | UTH",
  description:
    "Đăng ký học phần, tìm hướng dẫn học vụ, học bổng và các kênh hỗ trợ sinh viên UTH.",
};

const groups = [
  {
    heading: "Học tập",
    links: [
      ["Đăng ký học phần", "/dich-vu#hoc-phan"],
      ["Học phí và thanh toán", "/dich-vu#hoc-phi"],
      ["Học bổng", "/hoc-bong"],
      ["Thư viện số", "/dich-vu#thu-vien"],
    ],
  },
  {
    heading: "Thủ tục và hỗ trợ",
    links: [
      ["Xin giấy xác nhận", "/dich-vu#giay-to"],
      ["Thẻ sinh viên điện tử", "/dich-vu#the-sinh-vien"],
      ["Gửi yêu cầu hỗ trợ", services[8][1]],
      ["Dịch vụ trực tuyến", "/dich-vu"],
    ],
  },
  {
    heading: "Đời sống sinh viên",
    links: [
      ["Thông báo của trường", "/thong-bao"],
      ["Thể thao và nghiên cứu", "/doi-song-sinh-vien"],
      ["Tin tức và sự kiện", "/tin-tuc"],
      ["Đường đến các cơ sở", "/co-so-vat-chat"],
    ],
  },
];

export default function Page() {
  return (
    <Detail index={7}>
      <PortalHero
        model="student"
        title="Sinh viên"
        lead="Xem lịch học, đăng ký học phần và tra kết quả học tập tại Cổng sinh viên UTH."
      >
        <a className="primary" href={portal}>
          Cổng sinh viên <ArrowUpRight size={18} />
        </a>
        <Link href="/dich-vu#mat-khau">
          Quên mật khẩu? <ArrowRight size={16} />
        </Link>
      </PortalHero>
      <div className="student-index">
        {groups.map(({ heading, links }) => (
          <section key={heading} className="student-group">
            <h2 className="font-headline">{heading}</h2>
            {links.map(([title, href]) => {
              const Icon = href.startsWith("/") ? ArrowRight : ArrowUpRight;
              return (
                <Link href={href} key={href} className="student-link">
                  {title}
                  <Icon size={17} className="ink" aria-hidden="true" />
                </Link>
              );
            })}
          </section>
        ))}
      </div>
      <Link href="/doi-song-sinh-vien" className="student-life">
        <img
          src="/uth/uth-students.webp"
          alt="Sinh viên UTH trong ngày khai mạc giải bóng đá"
          loading="lazy"
        />
        <span>
          Đời sống sinh viên
          <ArrowUpRight />
        </span>
      </Link>
    </Detail>
  );
}
