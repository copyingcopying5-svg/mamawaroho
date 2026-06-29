"use client";

import Image from "next/image";
import { useState } from "react";

export default function ONGWebsiteMockup() { 
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [reference, setReference] = useState("");

  const saveDonation = async () => {
    try {
      const response = await fetch("/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          amount: Number(amount),
          payment_method: paymentMethod,
          transaction_reference: reference,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Erreur lors de l'enregistrement.");
        return;
      }

      alert("Merci ! Votre don a été enregistré avec succès.");

      setFullName("");
      setEmail("");
      setPhone("");
      setAmount("");
      setReference("");
      setPaymentMethod("");
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue.");
    }
  };


  return ( <div className="min-h-screen bg-white text-gray-800"> {/* HERO SECTION */} <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-emerald-600 to-teal-700 text-white"> <div className="absolute inset-0 bg-black/20"></div>

<div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
      <nav className="flex items-center justify-between mb-16">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="Logo Orphelinat MAMA WA ROHO"
            width={60}
            height={60}
            className="rounded-full object-cover"
          />

          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              Orphelinat MAMA WA ROHO
            </h1>

          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#" className="hover:text-green-200 transition">Accueil</a>
          <a href="#" className="hover:text-green-200 transition">Nos Actions</a>
          <a href="#" className="hover:text-green-200 transition">À propos</a>
          <a href="#" className="hover:text-green-200 transition">Contact</a>
        </div>

        <button className="bg-white text-green-700 px-5 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
          Faire un don
        </button>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-green-100 mb-4">
            Pour l'achat d'une parcelle.
          </p>

          <h2 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            Chaque don compte.
          </h2>

          <p className="text-lg text-green-50 leading-relaxed mb-8 max-w-xl">
            1$, 5$, 10$, 50$ quelle que soit la somme que vous choissez d'offrir, votre geste compte et participe à bâtir un espace sûr pour ces enfants.
          </p>

        </div>

        <div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] p-8 shadow-2xl">
            <div className="bg-white rounded-3xl p-8 text-gray-800">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold">Faire un don</h3>
                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  Sécurisé
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[10, 25, 50].map((amount) => (
                  <button
                    key={amount}
                    className="bg-gray-100 hover:bg-green-100 hover:text-green-700 transition rounded-2xl py-4 font-bold"
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              <input
                type="number"
                placeholder="Montant personnalisé"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 mb-5 outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="text"
                placeholder="Nom complet"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 mb-5 outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="email"
                placeholder="Adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 mb-5 outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="tel"
                placeholder="Numéro de téléphone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 mb-5 outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="text"
                placeholder="Référence de transaction"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 mb-5 outline-none focus:ring-2 focus:ring-green-500"
              />

              <div className="space-y-3 mb-6">
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
                  <p className="font-bold text-blue-700">Airtel Money</p>
                  <p className="text-gray-700">+243 977 100 048</p>
                </div>

                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
                  <p className="font-bold text-orange-600">Orange Money</p>
                  <p className="text-gray-700">+243 850 555 008</p>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
                  <p className="font-bold text-green-700">M-Pesa</p>
                  <p className="text-gray-700">+243 829 226 658</p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setPaymentMethod("Mobile Money");
                    saveDonation();
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 transition text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
                >
                  Confirmer le don mobile money
                </button>

                <button className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-2xl font-bold shadow-lg">
                  Payer avec PayPal
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* IMPACT SECTION */}
  <section className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <p className="text-green-600 font-semibold uppercase tracking-[0.25em] mb-4">
          Notre impact
        </p>

        <h3 className="text-4xl lg:text-5xl font-black mb-6">
          Ensemble, nous faisons la différence.
        </h3>

        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Grâce aux dons et aux partenaires, nous aidons des centaines de familles chaque année.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: '22+',
            desc: 'Enfants accompagnés',
          },
          {
            title: '12+',
            desc: 'Garçons',
          },
          {
            title: '10+',
            desc: 'Filles',
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-[28px] p-10 shadow-sm hover:shadow-xl transition"
          >
            <h4 className="text-5xl font-black text-green-600 mb-4">
              {item.title}
            </h4>
            <p className="text-lg text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* PROGRAMS SECTION */}
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
        <div>
          <p className="text-green-600 uppercase tracking-[0.25em] font-semibold mb-4">
            Nos programmes
          </p>

          <h3 className="text-4xl lg:text-5xl font-black max-w-2xl">
            Accompagnement des enfants dans tous les aspects de leur vie.
          </h3>
        </div>

        <p className="text-lg text-gray-600 max-w-xl">
          Nous accompagnons les enfants dans tous les aspects de leur vie.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {[
          {
            title: 'Éducation',
            desc: 'Soutien scolaire et accès à l école.',
          },
          {
            title: 'Santé',
            desc: 'Soins médicaux et suivi sanitaire.',
          },
          {
            title: 'Aide alimentaire',
            desc: 'Repas équilibrés et aide nutritionnelle.',
          },
        ].map((card, index) => (
          <div
            key={index}
            className="rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition border border-gray-100"
          >
            <div className="h-56 bg-gradient-to-br from-green-400 to-teal-500"></div>

            <div className="p-8">
              <h4 className="text-2xl font-bold mb-4">{card.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-6">{card.desc}</p>

              <button className="text-green-700 font-bold hover:underline">
                En savoir plus →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CTA SECTION */}
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto bg-gradient-to-r from-green-700 to-emerald-600 rounded-[40px] p-12 lg:p-20 text-white text-center shadow-2xl">
      <h3 className="text-4xl lg:text-6xl font-black leading-tight mb-6">
        Votre générosité peut transformer une vie.
      </h3>

      <p className="text-lg lg:text-xl text-green-50 max-w-3xl mx-auto mb-10">
        Rejoignez notre mission et participez au changement à travers vos dons et votre soutien.
      </p>

      <button className="bg-white text-green-700 px-10 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition shadow-xl">
        Soutenir l’orphelinat
      </button>
    </div>
  </section>

  {/* FOOTER */}
  <footer className="bg-gray-950 text-gray-400 py-12">
    <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-8 justify-between items-center">
      <div>
        <h4 className="text-white text-2xl font-bold mb-2">Orphelinat MAMA WA ROHO</h4>
        <p>© 2026 Tous droits réservés.</p>
      </div>

      <div className="flex gap-6 text-sm">
        <a href="#" className="hover:text-white transition">Facebook</a>
        <a href="#" className="hover:text-white transition">Instagram</a>
        <a href="#" className="hover:text-white transition">YouTube</a>
      </div>
    </div>
  </footer>
</div>

) }

