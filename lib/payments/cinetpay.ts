export interface CinetPayPaymentData {
  fullName: string;
  email: string;
  phone: string;
  amount: number;
}

export async function initiateCinetPayPayment(
  data: CinetPayPaymentData
) {
  console.log("Préparation du paiement CinetPay", data);

  // L'intégration réelle sera ajoutée lorsque
  // les clés API seront disponibles.

  return {
    success: false,
    message: "CinetPay bientôt disponible.",
  };
}