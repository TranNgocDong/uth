import Link from "next/link";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import Detail from "../ui/Detail";
import { Programs } from "../ui/Programs";
import CampusStories from "../ui/CampusStories";
import { Hero } from "../ui/Media";
import "../ui/catalog-pages.css";

export const metadata = { title: "Tra ngành và điểm chuẩn 2026 | UTH" };
export default function Page() {
  return (
    <Detail index={1}>
      <Programs />
      <section className="admissions-contacts">
        <div>
          <h2 className="font-headline">Trung tâm Tư vấn – Tuyển sinh</h2>
          <p>Phòng E.002, cổng 3, số 2 Võ Oanh, phường Thạnh Mỹ Tây, TP.HCM.</p>
        </div>
        <div>
          <a href="tel:02835128986">
            <Phone size={16} aria-hidden="true" />
            028 3512 8986
          </a>
          <a href="mailto:tuyensinh@ut.edu.vn">
            <Mail size={16} aria-hidden="true" />
            tuyensinh@ut.edu.vn
          </a>
        </div>
        <div>
          <button id="open-consult-btn">
            Soạn câu hỏi <Send size={16} aria-hidden="true" />
          </button>
          <Link href="/don-vi/41">
            Thông tin liên hệ <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CampusStories />
      <Hero />
    </Detail>
  );
}
