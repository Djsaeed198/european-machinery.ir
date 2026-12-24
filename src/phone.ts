/** Digits for a wa.me link. Handles Persian digits and local Iranian numbers (0912... -> 98912...). */
export function whatsappNumber(raw: string): string {
  const digits = raw
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/\D/g, '');
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('0')) return `98${digits.slice(1)}`;
  return digits;
}
