import { addresses } from "@/data/site";

// Address order follows the university directory. The tour follows the road.
export const campuses = [
  ["Võ Oanh", [106.71678, 10.8049]],
  ["An Khánh", [106.73193, 10.79206]],
  ["Tô Ký", [106.61873, 10.86573]],
  ["Phước Thắng", [107.1277633, 10.3829938], "17307382876852419580"],
  ["Đào Trí", [106.7441038, 10.7096551], "17923676730262711715"],
  ["Bình An", [106.9612457, 10.8018658], "15934381802609870087"],
].map(([name, point, cid], index) => ({
  name,
  point,
  address: addresses[index],
  href:
    "https://www.google.com/maps" +
    (cid ? "?cid=" + cid : "/search/?api=1&query=" + point[1] + "," + point[0]),
}));
export const stops = [2, 0, 1, 4, 5, 3].map((i) => campuses[i]);
