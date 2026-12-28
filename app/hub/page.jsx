import "@fontsource/chakra-petch/700.css";
import "@/features/portal/gate.css";
import Hub from "@/features/portal/Hub";
export const metadata = {
  title: "Cổng thông tin UTH",
  description:
    "Truy cập dịch vụ, tin tức, thông báo và danh bạ các đơn vị UTH.",
};
export default function Page() {
  return <Hub />;
}
