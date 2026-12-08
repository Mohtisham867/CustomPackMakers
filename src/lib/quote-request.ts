import emailjs from "@emailjs/browser";

export const salesEmail = "sales@custompackmakers.com";

const quoteLines = {
  from_name: "Name",
  from_email: "Email",
  phone_number: "Phone",
  company_name: "Company",
  product_type: "Product",
  material: "Material",
  dimensions: "Dimensions",
  quantity: "Quantity",
  printing: "Printing",
  lamination: "Lamination",
  card_thickness: "Card thickness",
  extra_finishing: "Finishing",
  message: "Notes",
};

export const emailDraftMessage = "Send the prepared quote from your email app, or contact " + salesEmail + ".";

export async function submitQuoteRequest(
  fields: Partial<Record<keyof typeof quoteLines, string>>,
  attachment?: File | null,
) {
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY, VITE_RECEIVER_EMAIL } = import.meta.env;

  if (VITE_EMAILJS_SERVICE_ID && VITE_EMAILJS_TEMPLATE_ID && VITE_EMAILJS_PUBLIC_KEY && !attachment) {
    await emailjs.send(VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, {
      to_email: VITE_RECEIVER_EMAIL || salesEmail,
      ...fields,
    }, VITE_EMAILJS_PUBLIC_KEY);
    return "sent";
  }

  const details = Object.entries(fields)
    .filter(([, value]) => value && value !== "N/A" && value !== "No additional message")
    .map(([key, value]) => `${quoteLines[key as keyof typeof quoteLines]}: ${value}`);
  if (attachment) details.push(`Please attach ${attachment.name} before sending.`);

  const draft = document.createElement("a");
  draft.href = `mailto:${salesEmail}?subject=Custom%20packaging%20quote&body=${encodeURIComponent(details.join("\n"))}`;
  draft.click();
  return "draft";
}
