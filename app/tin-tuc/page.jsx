import { ArrowDown, Search } from "lucide-react";
import { Archive } from "../ui/Archive";
import { archiveEntries, posts } from "../posts";
import Detail from "../ui/Detail";
import PortalHero from "../ui/PortalHero";
import { Feeds } from "../ui/Feeds";
import "../ui/news-pages.css";

export const metadata = { title: "Tin tức và sự kiện | UTH" };

export default function Page() {
  const entries = archiveEntries(false);
  const lead = posts.find(({ slug }) => slug === entries[0]?.slug)?.lead;
  return (
    <Detail index={3}>
      <PortalHero
        model="news"
        title="Tin tức & Sự kiện"
        lead="Theo dõi các cuộc thi, công trình nghiên cứu và hoạt động hợp tác của sinh viên, giảng viên UTH."
      >
        <a className="primary" href="#hub-news">
          Tin nổi bật <ArrowDown size={17} aria-hidden="true" />
        </a>
        <a className="press-jump" href="#kho-tin">
          <Search size={17} aria-hidden="true" /> Tìm trong kho tin
        </a>
      </PortalHero>
      <Feeds entries={entries} lead={lead} />
      <Archive entries={entries} />
    </Detail>
  );
}
