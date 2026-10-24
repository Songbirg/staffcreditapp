export const WHATSAPP_NUMBER = "27795897421"; // 079 589 7421 (SA format for wa.me)
export const WHATSAPP_DISPLAY = "+27 79 589 7421";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
