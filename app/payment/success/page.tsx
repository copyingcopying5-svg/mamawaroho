export default function PaymentSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-3xl p-10 text-center">
        <h1 className="text-3xl font-bold text-green-600">
          Merci
        </h1>

        <p className="mt-4 text-gray-600">
          Votre paiement a été effectué avec succès.
        </p>
      </div>
    </div>
  );
}