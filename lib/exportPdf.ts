import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function exportDonationsToPDF(donations: any[]) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Orphelinat MAMA WA ROHO", 14, 18);

  doc.setFontSize(12);
  doc.text("Rapport des dons", 14, 28);

  doc.text(
    `Date : ${new Date().toLocaleDateString()}`,
    14,
    36
  );

  autoTable(doc, {
    startY: 45,

    head: [[
      "Nom",
      "Email",
      "Téléphone",
      "Montant",
      "Paiement",
      "Date"
    ]],

    body: donations.map((d) => [
      d.full_name,
      d.email,
      d.phone,
      `$${d.amount}`,
      d.payment_method,
      new Date(d.created_at).toLocaleDateString(),
    ]),
  });

  doc.save("rapport_dons.pdf");
}