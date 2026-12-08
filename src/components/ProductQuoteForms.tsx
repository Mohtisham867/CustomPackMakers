import type { FormEvent, ReactNode } from "react";
import { toast } from "sonner";
import { emailDraftMessage, submitQuoteRequest } from "@/lib/quote-request";

function productField(form: HTMLFormElement, ...keys: string[]) {
  return Array.from(form.querySelectorAll<HTMLInputElement>("input"))
    .find(input => keys.some(key => input.id === key || input.name === key || input.id.endsWith(`-${key}`)));
}

export function ProductQuoteForms({ children }: { children: ReactNode }) {
  async function onSubmit(event: FormEvent<HTMLDivElement>) {
    const form = event.target;
    if (event.defaultPrevented || !(form instanceof HTMLFormElement) || !form.closest("section#quote-form")) return;

    event.preventDefault();
    const name = productField(form, "name", "uname", "nm");
    const email = form.querySelector<HTMLInputElement>('input[type="email"]');
    const quantity = productField(form, "quantity", "qty");
    const invalid = [name, email, quantity].find(input => input && !input.value.trim());
    if (invalid) {
      invalid.focus();
      toast.error("Enter your name, email and quantity to request a quote.");
      return;
    }
    if (quantity && (!Number.isInteger(Number(quantity.value)) || Number(quantity.value) < 1)) {
      quantity.focus();
      toast.error("Enter a quantity of at least 1.");
      return;
    }

    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submit?.disabled) return;
    if (submit) submit.disabled = true;
    const dimensions = [
      ["Length", productField(form, "length", "l")?.value],
      ["Width", productField(form, "width", "w")?.value],
      ["Depth", productField(form, "depth", "d")?.value],
      ["Height", productField(form, "height", "h")?.value],
      ["Size", productField(form, "size", "diameter")?.value],
    ].filter(([, value]) => value).map(([label, value]) => `${label} ${value} in`).join(", ");

    try {
      const result = await submitQuoteRequest({
        from_name: name?.value.trim(),
        from_email: email?.value.trim(),
        quantity: quantity?.value,
        product_type: document.querySelector("h1")?.textContent?.trim(),
        material: productField(form, "material")?.value,
        dimensions,
      });
      if (result === "sent") {
        form.reset();
        toast.success("Quote request submitted.");
      } else toast.info(emailDraftMessage);
    } catch {
      toast.error("The quote request could not be sent. Please try again or email us directly.");
    } finally {
      if (submit) submit.disabled = false;
    }
  }

  return <div onSubmit={onSubmit}>{children}</div>;
}
