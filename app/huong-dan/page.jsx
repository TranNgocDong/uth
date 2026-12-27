import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PortalHero from "../ui/PortalHero";
import Detail from "../ui/Detail";
import Guides from "../ui/Guides";

export const metadata = { title: "Hướng dẫn sử dụng dịch vụ | UTH" };
export default function Page() {
  return (
    <Detail index={4} section="Hướng dẫn sử dụng dịch vụ">
      <PortalHero
        model="services"
        title="Hướng dẫn sử dụng"
        eyebrow="Dịch vụ trực tuyến"
        lead="Lấy lại mật khẩu, đăng ký học phần và tìm hướng dẫn cho từng thủ tục học vụ."
      >
        <a className="primary" href="#huong-dan">
          Xem hướng dẫn <ArrowDown size={17} />
        </a>
        <Link href="/dich-vu">
          Tất cả dịch vụ <ArrowUpRight size={17} />
        </Link>
      </PortalHero>
      <Guides standalone />
    </Detail>
  );
}
