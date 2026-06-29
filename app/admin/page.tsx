"use client";

import { useEffect, useMemo, useState } from "react";
import { exportDonationsToPDF } from "@/lib/exportPdf";

interface Donation {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  amount: number;
  payment_method: string;
  created_at: string;
}

export default function AdminPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");
  const [periodFilter, setPeriodFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    loadDonations();
  }, []);

  async function loadDonations() {
    setLoading(true);

    const res = await fetch("/api/admin");
    const data = await res.json();

    setDonations(data);
    setLoading(false);
  }

  async function deleteDonation(id: number) {

  const confirmation = confirm(
    "Voulez-vous vraiment supprimer ce don ?"
  );

  if (!confirmation) return;

  const response = await fetch("/api/admin/delete", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });

  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  alert("Don supprimé.");

  loadDonations();
}

const filteredDonations = useMemo(() => {
  const today = new Date();

  return donations.filter((donation) => {

    const donationDate = new Date(donation.created_at);

    const matchName =
      donation.full_name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchPayment =
      paymentFilter === "" ||
      donation.payment_method === paymentFilter;

    let matchPeriod = true;

    switch (periodFilter) {

      case "today":
        matchPeriod =
          donationDate.toDateString() === today.toDateString();
        break;

      case "week":
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(today.getDate() - 7);

        matchPeriod = donationDate >= oneWeekAgo;
        break;

      case "month":
        matchPeriod =
          donationDate.getMonth() === today.getMonth() &&
          donationDate.getFullYear() === today.getFullYear();
        break;

      case "year":
        matchPeriod =
          donationDate.getFullYear() === today.getFullYear();
        break;

        case "custom":

        if (startDate && endDate) {

            const start = new Date(startDate);
            const end = new Date(endDate);

            // Inclure toute la journée de fin
            end.setHours(23, 59, 59, 999);

            matchPeriod =
            donationDate >= start &&
            donationDate <= end;

        }

        break;

      default:
        matchPeriod = true;
    }

    return matchName && matchPayment && matchPeriod;
  });

}, [donations, search, paymentFilter, periodFilter, startDate, endDate]);

const totalFiltered = filteredDonations.reduce(
    (sum, donation) => sum + Number(donation.amount),
    0
    );

    const averageDonation =
    filteredDonations.length > 0
        ? totalFiltered / filteredDonations.length
        : 0;

    const uniqueDonors = new Set(
    filteredDonations.map((d) => d.email)
).size;

  const totalAmount = donations.reduce(
    (sum, donation) => sum + Number(donation.amount),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}

      <div className="bg-green-700 text-white shadow">

        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold">
              Orphelinat MAMA WA ROHO
            </h1>

            <p className="text-green-100">
              Tableau de bord Administrateur
            </p>

          </div>

          <button
            onClick={loadDonations}
            className="bg-white text-green-700 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Actualiser
          </button>

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-8">

        {/* STATISTIQUES */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

          <div className="bg-green-600 text-white rounded-xl p-6 shadow">

            <p className="text-sm">Nombre de dons</p>

            <h2 className="text-4xl font-bold mt-3">
              {donations.length}
            </h2>

          </div>

          <div className="bg-blue-600 text-white rounded-xl p-6 shadow">

            <p className="text-sm">Montant total</p>

            <h2 className="text-4xl font-bold mt-3">
              ${totalAmount}
            </h2>

          </div>

          <div className="bg-emerald-600 text-white rounded-xl p-6 shadow">

            <p className="text-sm">Donateurs</p>

            <h2 className="text-4xl font-bold mt-3">
              {new Set(donations.map((d) => d.email)).size}
            </h2>

          </div>

          <div className="bg-orange-500 text-white rounded-xl p-6 shadow">

            <p className="text-sm">Dernier don</p>

            <h2 className="text-2xl font-bold mt-3">
              {donations.length > 0
                ? `$${donations[0].amount}`
                : "$0"}
            </h2>

          </div>

        </div>

        {/* RECHERCHE */}

        <div className="bg-white rounded-xl shadow p-6 mb-6">

          <input
            type="text"
            placeholder="Rechercher un donateur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
          />

          <select value={periodFilter} onChange={(e) => setPeriodFilter(e.target.value)} className="w-full border rounded-lg px-4 py-3 bg-white text-gray-900 border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none">

            <option value="all">
                Toutes les périodes
            </option>

            <option value="today">
                Aujourd'hui
            </option>

            <option value="week">
                Cette semaine
            </option>

            <option value="month">
                Ce mois
            </option>

            <option value="year">
                Cette année
            </option>

            <option value="custom">
                Période personnalisée
            </option>

            </select>

        </div>

        {periodFilter === "custom" && (
            <div className="grid md:grid-cols-2 gap-4 mt-4">

                <div>
                <label className="block mb-2 font-semibold">
                    Date de début
                </label>

                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full border rounded-lg px-4 py-3"
                />
                </div>

                <div>
                <label className="block mb-2 font-semibold">
                    Date de fin
                </label>

                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full border rounded-lg px-4 py-3 bg-white text-gray-900 border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                />
                </div>

            </div>
            )}

        <div className="flex justify-end mb-6">

            <button
                onClick={() => exportDonationsToPDF(filteredDonations)}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
            >
                Exporter en PDF
            </button>

        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">

            <h2 className="text-xl font-bold text-green-700 mb-4">
                Résultats des filtres
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

                <div>
                <p className="text-gray-500">Nombre de dons</p>
                <p className="text-2xl font-bold text-green-700">
                    {filteredDonations.length}
                </p>
                </div>

                <div>
                <p className="text-gray-500">Montant total</p>
                <p className="text-2xl font-bold text-green-700">
                    ${totalFiltered.toFixed(2)}
                </p>
                </div>

                <div>
                <p className="text-gray-500">Don moyen</p>
                <p className="text-2xl font-bold text-green-700">
                    ${averageDonation.toFixed(2)}
                </p>
                </div>

                <div>
                <p className="text-gray-500">Donateurs uniques</p>
                <p className="text-2xl font-bold text-green-700">
                    {uniqueDonors}
                </p>
                </div>

            </div>

            </div>

        {/* TABLEAU */}

        <div className="bg-white rounded-xl shadow overflow-hidden">

          {loading ? (

            <p className="p-10 text-center">
              Chargement...
            </p>

          ) : (

            <table className="w-full">

              <thead className="bg-green-700 text-white">

                <tr>

                  <th className="p-4 text-left">Nom</th>

                  <th className="p-4 text-left">Email</th>

                  <th className="p-4 text-left">Téléphone</th>

                  <th className="p-4 text-left">Montant</th>

                  <th className="p-4 text-left">Paiement</th>

                  <th className="p-4 text-left">Date</th>

                  <th className="p-4 text-center">Action</th>

                </tr>

              </thead>

              <tbody>

                {filteredDonations.map((donation) => (

                  <tr
                    key={donation.id}
                    className="border-b hover:bg-green-50 transition"
                  >

                    <td className="p-4 text-gray-800 font-medium">{donation.full_name}</td>

                    <td className="p-4 text-gray-800 font-medium">{donation.email}</td>

                    <td className="p-4 text-gray-800 font-medium">{donation.phone}</td>

                    <td className="p-4 text-gray-800 font-medium">
                      ${donation.amount}
                    </td>

                    <td className="p-4 text-gray-800 font-medium">
                      {donation.payment_method}
                    </td>

                    <td className="p-4 text-gray-800 font-medium">
                      {new Date(
                        donation.created_at
                      ).toLocaleDateString()}
                    </td>

                    <td className="p-4 text-center">

                        <button
                            onClick={() => deleteDonation(donation.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg">
                            Supprimer
                        </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </div>
  );
}