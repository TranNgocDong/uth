function officePhone(office, number) {
  const digits = number.replaceAll(" ", "");
  return {
    number,
    label: office + " · " + number,
    href: "tel:" + digits,
    internationalHref: "tel:+84" + digits.slice(1),
  };
}

export const CONTACTS = {
  email: "ut-hcmc@ut.edu.vn",
  admissionsEmail: "tuyensinh@ut.edu.vn",
  admissions: officePhone("Tuyển sinh", "028 3512 8986"),
  training: officePhone("Đào tạo", "028 3899 2862"),
  administration: officePhone("Văn thư", "028 3899 1373"),
};
