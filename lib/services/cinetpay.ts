import { cinetpayConfig } from "@/lib/config/cinetpay";

export interface CinetPayPaymentRequest {
  transactionId: string;
  amount: number;
  currency: string;
  description: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export class CinetPayService {
  static async createPayment(data: CinetPayPaymentRequest) {
  const payload = {
    apikey: cinetpayConfig.apiKey,
    site_id: cinetpayConfig.siteId,

    transaction_id: data.transactionId,

    amount: data.amount,

    currency: data.currency,

    description: data.description,

    notify_url: `${cinetpayConfig.appUrl}/api/cinetpay/notify`,

    return_url: `${cinetpayConfig.appUrl}/payment/success`,

    customer_name: data.customerName,

    customer_email: data.customerEmail,

    customer_phone_number: data.customerPhone,
  };

  // Tant que les clés API sont absentes,
  // on retourne simplement le payload.
  if (!cinetpayConfig.apiKey || !cinetpayConfig.siteId) {
    return {
      configured: false,
      payload,
    };
  }

  // Ici viendra l'appel officiel à CinetPay.
  // Nous l'ajouterons lorsque votre compte sera validé.

  return {
    configured: true,
    payload,
  };
}
}