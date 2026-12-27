const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwiSSy4y4i2gS0Ezz-EiOUtf5NCCkteEwqO-TtD6MrZsk8ZfJPTl_zjVoT0dR-j9LfT/exec";

const TIMEOUT_MS = 20_000;

/** Keys match what the Apps Script expects. */
export interface Enquiry {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  message: string;
}

/**
 * Resolves to true only when the script answers { "ok": true }.
 * False means "not confirmed", not "not delivered": after a timeout or a blocked
 * response the message may still have arrived, so the page must not say it failed.
 */
export const sendEnquiry = async (enquiry: Enquiry): Promise<boolean> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      // text/plain keeps this a simple request. Apps Script does not answer CORS preflights.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(enquiry),
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const reply = await response.json();
    return reply?.ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};
