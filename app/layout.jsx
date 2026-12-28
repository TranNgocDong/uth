import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/spline-sans-mono";
import "material-symbols/outlined.css";
import Motion from "@/animations/Motion";
import { Curtain } from "@/animations/Curtain";
import { Overlays } from "@/components/navigation/Overlays";
import { searchIndex } from "@/features/search/searchIndex";
import "./globals.css";
import "@/styles/editorial.css";

export const metadata = {
  title: "UTH | Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh",
  description:
    "Bản thiết kế trang chủ UTH. Tin tức, thông báo, tuyển sinh và dịch vụ sinh viên.",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/uth-mark.png" },
};
export default function Layout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('uth-theme')==='teal')document.documentElement.classList.add('dark')}catch{}",
          }}
        />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-light-on-tertiary-container">
        <div id="top" tabIndex={-1} />
        <Curtain>{children}</Curtain>
        <Overlays searchIndex={searchIndex} />
        <Motion />
      </body>
    </html>
  );
}
