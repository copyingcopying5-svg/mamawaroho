import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      full_name,
      email,
      phone,
      amount,
      payment_method,
      transaction_reference,
    } = body;

    const { error } = await supabaseAdmin
      .from("donations")
      .insert([
        {
          full_name,
          email,
          phone,
          amount,
          payment_method,
          transaction_reference,
        },
      ]);

    if (error) {
      console.error(error);

      return NextResponse.json(
        { message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Don enregistré avec succès",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}