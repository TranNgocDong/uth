import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Detail from "../ui/Detail";
import { Archive } from "../ui/Archive";
import PortalHero from "../ui/PortalHero";
import { archiveEntries } from "../posts";
import "../ui/news-pages.css";

export const metadata = { title: "Thông báo | UTH" };

export default function Page() {
  return (
    <Detail index={6}>
      <PortalHero
        model="notices"
        title="Thông báo"
        lead="Tra cứu lịch tuyển sinh, kế hoạch nghiên cứu và thông tin về các đợt tốt nghiệp tại UTH."
      >
        <a className="primary" href="#kho-thong-bao">
          Tra cứu thông báo <ArrowDown size={17} aria-hidden="true" />
        </a>
        <Link className="press-jump" href="/tin-tuc">
          Tin tức & Sự kiện <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </PortalHero>
      <Archive notices entries={archiveEntries(true)} />
    </Detail>
  );
}
