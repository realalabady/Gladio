// wa.me يريد الرقم الدولي بأرقام فقط: "05x xxx xxxx" أو "+9665xxxxxxxx" → "9665xxxxxxxx".
// فارغ = لا رقم مضبوط في الإعدادات، فيُخفى زر واتساب.
export const toWhatsAppNumber = (phone: string | undefined): string =>
  (phone || "")
    .replace(/\D/g, "")
    .replace(/^00/, "")
    .replace(/^0/, "966");

export const whatsAppLink = (phone: string | undefined): string => {
  const n = toWhatsAppNumber(phone);
  return n ? `https://wa.me/${n}` : "";
};
