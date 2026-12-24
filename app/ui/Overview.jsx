import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { units, directoryLabels } from "../records";
export function Overview() {
  return (
    <section id="hub-units">
      <Link href="/co-so-vat-chat" className="campus-link">
        <img loading="lazy" src="/uth/7.webp" alt="Khuôn viên trường UTH" />
        <span>
          Khám phá các cơ sở <ArrowRight size={21} />
        </span>
      </Link>
      <div className="directory-overview">
        <h2 className="font-headline text-headline-lg">
          <Link href="/don-vi">Danh bạ UTH</Link>
        </h2>
        {directoryLabels.map((label, i) => (
          <Link key={label} href={"/don-vi?nhom=" + (i + 1)}>
            {label}
            <small>{units.filter((u) => u.category === i).length} đơn vị</small>
            <ArrowRight size={18} />
          </Link>
        ))}
        <Link href="/don-vi" className="ink">
          Xem toàn bộ danh bạ →
        </Link>
      </div>
    </section>
  );
}
