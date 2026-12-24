import PortalHero from "../ui/PortalHero";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import Detail from "../ui/Detail";
import { Services } from "../ui/Services";
import { services } from "../content";
import { guides } from "../guides";

export const metadata = { title: "Dịch vụ trực tuyến | UTH" };
export default function Page() {
  return (
    <Detail index={4}>
      <PortalHero
        model="services"
        title="Dịch vụ trực tuyến"
        lead="Chọn nhóm người dùng để tìm đúng cổng học vụ, thư viện, học bổng và các dịch vụ hỗ trợ của UTH."
      >
        <a className="primary" href="#tien-ich">
          Chọn dịch vụ <ArrowDown size={17} />
        </a>
        <a href="#huong-dan">
          Hướng dẫn thủ tục <ArrowDown size={16} />
        </a>
      </PortalHero>
      <Services />
      <section
        id="huong-dan"
        className="support-guide grid lg:grid-cols-3 items-start gap-6"
      >
        <div className="flex flex-col gap-3 items-start">
          <span className="eyebrow">Sinh viên</span>
          <h2 className="font-headline text-headline-lg">
            Hướng dẫn thường dùng
          </h2>
          <p className="muted text-body-md">
            Chọn việc bạn cần làm để xem từng bước và mở đúng cổng của trường.
          </p>
          <a
            href={services[8][1]}
            className="ink text-label-lg inline-flex gap-1 items-center"
          >
            Gửi yêu cầu hỗ trợ <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="lg:col-span-2 service-faq">
          {guides.map(({ id, title, body, actions }) => (
            <details key={id} id={id} className="guide">
              <summary className="text-title-md">
                {title}
                <Plus size={18} aria-hidden="true" />
              </summary>
              <div className="flex flex-col gap-4 pb-5">
                <p className="text-body-md muted">{body}</p>
                <div className="flex flex-wrap gap-2">
                  {actions.map(([label, url], i) => (
                    <a key={url} className={i ? "chip" : "primary"} href={url}>
                      {label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
    </Detail>
  );
}
