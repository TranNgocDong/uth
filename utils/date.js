// News records store dates in Vietnamese day/month/year order.
export function isoDate(date = "") {
  return date.split("/").reverse().join("-");
}
