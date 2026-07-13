import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("Webhook CinetPay reçu :", body);

    // Ici, plus tard :
    // 1. Vérifier la signature CinetPay
    // 2. Vérifier le statut du paiement
    // 3. Enregistrer dans Supabase

    return NextResponse.json({
      success: true,
      message: "Notification reçue.",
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