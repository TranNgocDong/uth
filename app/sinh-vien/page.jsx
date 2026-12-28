import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PortalHero from "@/components/layout/PortalHero";
import Detail from "@/components/layout/Detail";
import { portal } from "@/config/endpoints";
import { Services } from "@/features/services/Services";
import CampusStories from "@/features/campuses/CampusStories";

export const metadata = {
  title: "Sinh viên | UTH",
  description:
    "Đăng ký học phần, tìm hướng dẫn học vụ, học bổng và các kênh hỗ trợ sinh viên UTH.",
};

export default function Page() {
  return (
    <Detail index={7}>
      <PortalHero
        model="student"
        photo="/uth/4.webp"
        alt="Sinh viên UTH thực hành tại phòng thí nghiệm"
        eyebrow="Góc sinh viên"
        title={
          <>
            Sinh viên <em>UTH</em>
          </>
        }
        lead="Từ lịch học đến học bổng, tìm nhanh những việc bạn cần trong học kỳ này."
      >
        <a className="primary" href={portal}>
          Cổng sinh viên <ArrowUpRight size={18} />
        </a>
        <Link href="/huong-dan#mat-khau">
          Quên mật khẩu? <ArrowRight size={16} />
        </Link>
      </PortalHero>
      <Services student />
      <CampusStories />
      <nav aria-label="Thông tin sinh viên" className="v2-resources">
        <Link href="/tin-tuc">
          Tin tức và sự kiện <ArrowUpRight size={17} />
        </Link>
        <Link href="/co-so-vat-chat">
          Đường đến các cơ sở <ArrowUpRight size={17} />
        </Link>
        <Link href="/huong-dan">
          Hướng dẫn sinh viên <ArrowUpRight size={17} />
        </Link>
      </nav>
    </Detail>
  );
}
