export const cinetpayConfig = {
  apiKey: process.env.CINETPAY_API_KEY ?? "",
  siteId: process.env.CINETPAY_SITE_ID ?? "",
  secretKey: process.env.CINETPAY_SECRET_KEY ?? "",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
};

export function isCinetPayConfigured() {
  return (
    cinetpayConfig.apiKey !== "" &&
    cinetpayConfig.siteId !== ""
  );
}