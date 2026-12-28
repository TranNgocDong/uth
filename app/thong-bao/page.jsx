import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Detail from "@/components/layout/Detail";
import { NewsArchive } from "@/features/news/NewsArchive";
import PortalHero from "@/components/layout/PortalHero";
import { archiveEntries } from "@/features/news/data/posts";
import "@/features/news/news-pages.css";

export const metadata = { title: "Thông báo | UTH" };

export default function Page() {
  return (
    <Detail index={6}>
      <PortalHero
        eyebrow="Cổng thông tin UTH"
        model="notices"
        title="Thông báo"
        lead="Tra cứu thông báo về tuyển sinh, học vụ và nghiên cứu theo chủ đề hoặc thời gian đăng."
      >
        <a className="primary" href="#kho-thong-bao">
          Tra cứu thông báo <ArrowDown size={17} aria-hidden="true" />
        </a>
        <Link className="press-jump" href="/tin-tuc">
          Tin tức & Sự kiện <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </PortalHero>
      <NewsArchive notices entries={archiveEntries(true)} />
    </Detail>
  );
}
