import data from "./site.json";
import unitInfo from "@/features/departments/data/unit-info.json";
const { slides } = data;
const links = data.links.map((link, id) => {
  const info = unitInfo[id];
  if (info?.url)
    return [link[0].replace(/ (xem cơ cấu tổ chức)$/i, ""), info.url];
  return link;
});
export { links, slides };
export const addresses = [
  "Số 2, đường Võ Oanh, Phường Thạnh Mỹ Tây, TP.HCM.",
  "Số 10, đường số 12, Phường An Khánh, TP.HCM.",
  "Số 70, đường Tô Ký, Phường Trung Mỹ Tây, TP.HCM.",
  "Số 17, đường 3 tháng 2, Phường Phước Thắng, TP.HCM.",
  "Số 33, đường Đào Trí, Phường Phú Thuận, TP.HCM.",
  "Cơ sở thực hành Đồng Nai, xã Bình An, Thành phố Đồng Nai.",
];
