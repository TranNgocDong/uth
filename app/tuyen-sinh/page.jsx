import { CONTACTS } from "@/config/contacts";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import Detail from "@/components/layout/Detail";
import { Programs } from "@/features/admissions/Programs";
import CampusStories from "@/features/campuses/CampusStories";
import { AdmissionsBanner } from "@/features/admissions/AdmissionsBanner";
import "@/styles/catalog-pages.css";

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
          <a href={CONTACTS.admissions.href}>
            <Phone size={16} aria-hidden="true" />
            {CONTACTS.admissions.number}
          </a>
          <a href={"mailto:" + CONTACTS.admissionsEmail}>
            <Mail size={16} aria-hidden="true" />
            {CONTACTS.admissionsEmail}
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
      <AdmissionsBanner />
    </Detail>
  );
}
