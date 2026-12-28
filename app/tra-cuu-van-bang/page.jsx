import {
  ArrowUpRight,
  GraduationCap,
  FileSearch,
  ShieldCheck,
} from "lucide-react";
import Detail from "@/components/layout/Detail";
import PortalHero from "@/components/layout/PortalHero";
import { services } from "@/features/services/data/servicePaths";
export const metadata = { title: "Tra cứu văn bằng và chứng chỉ | UTH" };
const steps = [
  [
    GraduationCap,
    "Chọn loại văn bằng",
    "Chọn bậc đào tạo hoặc loại chứng chỉ cần kiểm tra.",
  ],
  [
    FileSearch,
    "Nhập thông tin",
    "Nhập số hiệu văn bằng, chứng chỉ hoặc họ tên người được cấp.",
  ],
  [
    ShieldCheck,
    "Xem kết quả",
    "Điền mã bảo vệ rồi chọn “Tra cứu ngay” trên hệ thống của trường.",
  ],
];
export default function Page() {
  return (
    <Detail index={4} section="Tra cứu văn bằng và chứng chỉ">
      <PortalHero
        title="Tra cứu văn bằng"
        model="certificate"
        lead="Kiểm tra thông tin văn bằng và chứng chỉ do UTH cấp trên hệ thống xác minh của trường."
      >
        <a
          className="primary"
          target="_blank"
          rel="noopener noreferrer"
          href={services[4][1]}
        >
          Mở cổng tra cứu <ArrowUpRight size={18} />
        </a>
        <span className="portal-domain">verify.uth.edu.vn</span>
      </PortalHero>
      <section className="portal-instructions" aria-label="Cách tra cứu">
        {steps.map(([Icon, label, body]) => (
          <div key={label}>
            <Icon size={31} strokeWidth={1.55} />
            <h2>{label}</h2>
            <p>{body}</p>
          </div>
        ))}
      </section>
    </Detail>
  );
}
