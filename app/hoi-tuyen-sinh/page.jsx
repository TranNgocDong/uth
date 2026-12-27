import { ArrowDown, Phone } from "lucide-react";
import Detail from "../ui/Detail";
import PortalHero from "../ui/PortalHero";
import QuestionDraft from "./QuestionDraft";
import "./consultation.css";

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
        <a href="tel:02835128986">
          <Phone size={16} aria-hidden="true" /> 028 3512 8986
        </a>
      </PortalHero>
      <QuestionDraft />
    </Detail>
  );
}
