import Detail from "../ui/Detail";
import Finder from "./Finder";
import "../ui/catalog-pages.css";
import "../ui/tasks.css";

export const metadata = { title: "Tìm kiếm toàn trường | UTH" };
export default function Page() {
  return (
    <Detail section="Tìm kiếm toàn trường">
      <Finder />
    </Detail>
  );
}
