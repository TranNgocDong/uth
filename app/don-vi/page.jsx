import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Detail from "@/components/layout/Detail";
import PortalHero from "@/components/layout/PortalHero";
import { Units } from "@/features/departments/DepartmentList";
import { PartnerDirectory } from "@/features/departments/PartnerDirectory";
import { units } from "@/features/departments/data/units";
import "@/styles/catalog-pages.css";

export const metadata = { title: "Danh bạ đơn vị | UTH" };
export default function Page() {
  return (
    <Detail index={2}>
      <PortalHero
        model="directory"
        eyebrow="Cơ cấu tổ chức"
        title="Danh bạ đơn vị"
        lead={`Tìm nơi hỗ trợ trong ${units.length} đơn vị của UTH theo tên, công việc hoặc thông tin liên hệ.`}
      >
        <a className="primary" href="#danh-ba">
          Tìm đơn vị <ArrowDown size={18} aria-hidden="true" />
        </a>
        <Link className="index-shortcut" href="/co-so-vat-chat">
          Cơ sở đào tạo <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </PortalHero>
      <Units />
      <PartnerDirectory />
    </Detail>
  );
}
