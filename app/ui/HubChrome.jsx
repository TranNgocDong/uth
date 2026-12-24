import { ArrowLeft, ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { Brand } from "./Brand";
import { addresses } from "../content";
import { pages } from "../records";
import { mainLinks, utilities } from "./portalLinks";

export function HubHeader({ index, section }) {
  return (
    <header className="portal-head">
      <a href="/" data-back-experience="" aria-label="Trang chủ UTH">
        <Brand />
      </a>
      <nav className="crumbs" aria-label="Vị trí trang">
        <a href="/hub" data-portal-page="">
          <ArrowLeft size={16} /> Cổng thông tin
        </a>
        {section && index ? (
          <>
            <span aria-hidden="true">/</span>
            <a href={pages[index][1]} data-portal-page="">
              {pages[index][0]}
            </a>
          </>
        ) : null}
        <span className="sr-only" aria-current="page">
          {section || pages[index][0]}
        </span>
      </nav>
      <button
        data-open-search=""
        aria-keyshortcuts="/"
        aria-label="Tìm kiếm"
        className="portal-find"
      >
        <Search size={17} />
        <span>Tìm kiếm</span>
        <kbd>/</kbd>
      </button>
    </header>
  );
}

function Phones() {
  return (
    <>
      <a href="tel:02835128986">Tuyển sinh · 028 3512 8986</a>
      <a href="tel:02838992862">Đào tạo · 028 3899 2862</a>
      <a href="tel:02838991373">Văn thư · 028 3899 1373</a>
    </>
  );
}
function Socials() {
  return (
    <>
      <a href="https://www.facebook.com/TruongDHGiaothongvantaiTPHCM">
        Facebook ↗
      </a>
      <a href="https://www.youtube.com/TruongDHGiaothongvantaiTPHCM">
        YouTube ↗
      </a>
      <a href="https://ut.edu.vn/rss.php">RSS ↗</a>
    </>
  );
}

export function Contacts() {
  return (
    <footer id="hub-footer" className="portal-footer">
      <div className="portal-bottom">
        <div className="portal-end">
          <a href="/hub" data-portal-page="">
            <ArrowLeft size={19} /> Cổng thông tin
          </a>
          <a href="/" data-back-experience="">
            Trang chủ UTH <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="portal-cols">
          <section>
            <h2>
              Trường Đại học Giao thông vận&nbsp;tải <br /> Thành phố Hồ Chí
              Minh
            </h2>
            <a href="mailto:ut-hcmc@ut.edu.vn">ut-hcmc@ut.edu.vn</a>
            <Phones />
          </section>
          <nav aria-label="Chuyên mục UTH">
            {mainLinks.map(([label, href]) => (
              <a key={href} href={href} data-portal-page="">
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
          <nav aria-label="Tiện ích UTH">
            {[
              ...utilities,
              ["Phụ huynh", "/phu-huynh"],
              ["Các cơ sở của UTH", "/co-so-vat-chat"],
              ["Quản trị đại học", "/quan-tri"],
            ].map(([label, href]) => (
              <a key={href} href={href} data-portal-page="">
                {label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
        </div>
        <details className="portal-address">
          <summary>
            <span className="footer-wide">Địa chỉ các cơ sở</span>
            <span className="footer-compact">
              Điện thoại và địa chỉ <ChevronDown size={17} aria-hidden="true" />
            </span>
          </summary>
          <div className="footer-compact footer-phones">
            <Phones />
          </div>
          <div className="footer-sites">
            {addresses.map((address) => (
              <p key={address}>{address}</p>
            ))}
          </div>
          <div className="footer-compact footer-socials">
            <Socials />
          </div>
        </details>
        <div className="portal-base">
          <span>
            <span className="footer-wide">
              Bản thiết kế tham khảo. Website chính thức tại
            </span>
            <span className="footer-compact">Bản tham khảo ·</span>{" "}
            <a href="https://ut.edu.vn/">ut.edu.vn ↗</a>
          </span>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
