import { NextResponse } from "next/server";
import { cinetpayConfig, isCinetPayConfigured } from "@/lib/config/cinetpay";
import { CinetPayService } from "@/lib/services/cinetpay";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      amount,
    } = body;

    // Vérification des champs
    if (!fullName || !email || !phone || !amount) {
      return NextResponse.json(
        {
          success: false,
          message: "Tous les champs sont obligatoires.",
        },
        { status: 400 }
      );
    }

    // ✅ À METTRE ICI
    if (!isCinetPayConfigured()) {
      return NextResponse.json(
        {
          success: false,
          message:
            "CinetPay n'est pas encore configuré. Les clés API seront ajoutées après la validation administrative de l'ONG.",
        },
        { status: 503 }
      );
    }

    // Ici viendra plus tard l'appel à l'API CinetPay

    const result = await CinetPayService.createPayment({
        transactionId: `DON-${Date.now()}`,
        amount: Number(amount),
        currency: "USD",
        description: "Don pour l'orphelinat Mama wa Roho",
        customerName: fullName,
        customerEmail: email,
        customerPhone: phone,
    });

    return NextResponse.json({
        success: true,
        configured: result.configured,
        message: result.configured
            ? "CinetPay est configuré."
            : "CinetPay est prêt. Il ne manque que les clés API.",
        payload: result.payload,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Erreur serveur.",
      },
      { status: 500 }
    );
  }
}