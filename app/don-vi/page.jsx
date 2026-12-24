import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Detail from "../ui/Detail";
import PortalHero from "../ui/PortalHero";
import { Units } from "../ui/Lists";
import { Directory } from "../ui/Media";
import { units } from "../records";
import "../ui/catalog-pages.css";

export const metadata = { title: "Danh bạ đơn vị | UTH" };
export default function Page() {
  return (
    <Detail index={2}>
      <PortalHero
        model="directory"
        title="Danh bạ đơn vị"
        lead={`Tìm đầu mối liên hệ trong ${units.length} viện, khoa, phòng ban và tổ chức của trường theo tên hoặc việc bạn cần hỗ trợ.`}
      >
        <a className="primary" href="#danh-ba">
          Tìm đơn vị <ArrowDown size={18} aria-hidden="true" />
        </a>
        <Link className="index-shortcut" href="/co-so-vat-chat">
          Cơ sở đào tạo <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </PortalHero>
      <Units />
      <Directory />
    </Detail>
  );
}
