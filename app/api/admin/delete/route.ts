import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();

    const { error } = await supabaseAdmin
      .from("donations")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Don supprimé avec succès.",
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Erreur serveur." },
      { status: 500 }
    );
  }
}