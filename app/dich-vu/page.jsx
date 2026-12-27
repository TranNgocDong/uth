import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PortalHero from "../ui/PortalHero";
import Detail from "../ui/Detail";
import { Services } from "../ui/Services";
import Guides from "../ui/Guides";

export const metadata = { title: "Dịch vụ trực tuyến | UTH" };
export default function Page() {
  return (
    <Detail index={4}>
      <PortalHero
        model="services"
        title="Dịch vụ trực tuyến"
        eyebrow="Cổng thông tin UTH"
        lead="Chọn nhóm người dùng để tìm đúng dịch vụ, hướng dẫn và đơn vị hỗ trợ."
      >
        <a className="primary" href="#tien-ich">
          Chọn dịch vụ <ArrowDown size={17} />
        </a>
        <Link href="/huong-dan">
          Hướng dẫn sử dụng <ArrowUpRight size={17} />
        </Link>
      </PortalHero>
      <Services />
      <Guides />
    </Detail>
  );
}
