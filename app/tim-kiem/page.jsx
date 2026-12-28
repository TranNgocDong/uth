import { searchIndex } from "@/features/search/searchIndex";
import Detail from "@/components/layout/Detail";
import Finder from "@/features/search/Finder";
import "@/styles/catalog-pages.css";
import "@/styles/tasks.css";

export const metadata = { title: "Tìm kiếm toàn trường | UTH" };
export default function Page() {
  return (
    <Detail section="Tìm kiếm toàn trường">
      <Finder entries={searchIndex} />
    </Detail>
  );
}
