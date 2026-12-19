import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata = {
  title: "UTH | Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh",
  description:
    "Bản thiết kế trang chủ UTH. Tin tức, thông báo, tuyển sinh và dịch vụ sinh viên.",
  robots: { index: false, follow: false },
  icons: { icon: "/uth-icon.png" },
};
export default function Layout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('uth-theme')==='teal')document.documentElement.dataset.theme='teal'}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
