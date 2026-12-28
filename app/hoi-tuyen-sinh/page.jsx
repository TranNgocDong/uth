import { CONTACTS } from "@/config/contacts";
import { ArrowDown, Phone } from "lucide-react";
import Detail from "@/components/layout/Detail";
import PortalHero from "@/components/layout/PortalHero";
import QuestionDraft from "@/features/admissions/QuestionDraft";
import "@/features/admissions/consultation.css";

export const metadata = { title: "Hỏi tuyển sinh | UTH" };

export default function Page() {
  return (
    <Detail index={1} section="Hỏi tuyển sinh">
      <PortalHero
        model="student"
        photo="/uth/5.webp"
        alt="Hai sinh viên UTH tại hành lang giảng đường"
        eyebrow="Trung tâm Tư vấn – Tuyển sinh"
        title="Hỏi tuyển sinh"
        lead="Bạn cần tư vấn chọn ngành, điều kiện xét tuyển hay hồ sơ nhập học? Soạn thư hoặc gọi trực tiếp cho UTH."
      >
        <a className="primary" href="#soan-thu">
          Soạn thư <ArrowDown size={17} aria-hidden="true" />
        </a>
        <a href={CONTACTS.admissions.href}>
          <Phone size={16} aria-hidden="true" />
          {" " + CONTACTS.admissions.number}
        </a>
      </PortalHero>
      <QuestionDraft />
    </Detail>
  );
}
