import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { app } from "@/config/endpoints";
import { services } from "@/features/services/data/servicePaths";
import { guides } from "@/features/services/data/guides";
import "@/styles/tasks.css";

// Keep the old /dich-vu#... entry points working alongside the standalone guide.
export default function Guides({ standalone = false }) {
  return (
    <section id="huong-dan" className="v2-guides">
      <aside>
        <h2 className="font-headline">
          {standalone ? "Thủ tục sinh viên" : "Hướng dẫn thường dùng"}
        </h2>
        <a href={app} className="portal-app">
          <img
            src="/app.svg"
            alt="Mã QR tải ứng dụng UTH"
            width="96"
            height="96"
            loading="lazy"
          />
          <div>
            Tải ứng dụng UTH <ArrowUpRight size={17} />
            <p>Quét mã hoặc chạm để cài đặt.</p>
          </div>
        </a>
        <a className="v2-guide-link" href={services[8][1]}>
          Gửi yêu cầu hỗ trợ <ArrowUpRight size={17} />
        </a>
        {!standalone && (
          <Link className="v2-guide-link" href="/huong-dan">
            Trang hướng dẫn <ArrowUpRight size={17} />
          </Link>
        )}
      </aside>
      <div>
        {guides.map(({ id, title, body, actions }) => (
          <details key={id} id={id} className="guide">
            <summary>
              {title}
              <Plus size={20} aria-hidden="true" />
            </summary>
            <p>{body}</p>
            <div className="v2-guide-actions">
              {actions.map(([label, url]) => (
                <a key={url} href={url}>
                  {label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
