import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail, Phone } from "lucide-react";
import Detail from "../ui/Detail";
import PortalHero from "../ui/PortalHero";
import { Programs } from "../ui/Programs";
import { Hero } from "../ui/Media";
import "../ui/catalog-pages.css";

export const metadata = { title: "Tra ngành và điểm chuẩn 2026 | UTH" };
export default function Page() {
  return (
    <Detail index={1}>
      <PortalHero
        model="admission"
        eyebrow="Năm 2026 · Mã trường UTH"
        title="Tuyển sinh"
        lead="Tra điểm chuẩn đại học năm 2026 theo mã xét tuyển, chương trình và nơi học. Tìm hiểu thêm các ngành sau đại học và chương trình liên kết quốc tế."
      >
        <a className="primary" href="#chuong-trinh">
          Tra điểm chuẩn <ArrowDown size={18} aria-hidden="true" />
        </a>
        <button className="index-shortcut" id="open-consult-btn">
          Hỏi về tuyển sinh <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </PortalHero>
      <Programs />
      <section className="admissions-contacts">
        <div>
          <h2 className="font-headline">Trung tâm Tư vấn – Tuyển sinh</h2>
          <p>Phòng E.002, cổng 3, số 2 Võ Oanh, phường Thạnh Mỹ Tây, TP.HCM.</p>
        </div>
        <div>
          <a href="tel:02835128986">
            <Phone size={17} aria-hidden="true" />
            028 3512 8986
          </a>
          <a href="mailto:tuyensinh@ut.edu.vn">
            <Mail size={17} aria-hidden="true" />
            tuyensinh@ut.edu.vn
          </a>
        </div>
        <Link href="/don-vi/41">
          Thông tin liên hệ <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
      <Hero />
    </Detail>
  );
}
