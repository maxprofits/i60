import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PRODUCT = {
  id: "i60",
  name: "i60 Suit Max",
  price: 20000,
  oldPrice: 35000,
  images: [
    "/images/i60/i60-1.avif",
    "/images/i60/i60-2.avif",
    "/images/i60/i60-3.avif",
    "/images/i60/i60-4.avif",
  ],
  short: "Montre connectée i60 Suit Max — coffret complet",
};

const formatXAF = (n) =>
  new Intl.NumberFormat("fr-CM", { style: "currency", currency: "XAF" }).format(n);

const normalize = (s) =>
  (s || "").toString().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

const LOCAL_CITIES = ["douala", "yaounde", "bafoussam"];
const isLocalCity = (city) => LOCAL_CITIES.includes(normalize(city));
const calcShipping = (city) => (isLocalCity(city) ? 1000 : null);

const WHATSAPP_NUMBER = "237682228623";

function buildWhatsAppMessage({ client, phone, address, city, zip, cart }) {
  const subtotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = calcShipping(city);
  const total = shipping === null ? null : subtotal + shipping;
  const list = cart.map((it) => `• ${it.name} x ${it.qty} — ${formatXAF(it.price * it.qty)}`).join("\n");
  const payment = isLocalCity(city) ? "Espèces à la livraison (COD)" : "Paiement avant expédition";
  const shippingText = shipping === null ? "À discuter" : formatXAF(shipping);
  const totalText = shipping === null ? `${formatXAF(subtotal)} + livraison` : formatXAF(total);

  const text = `Bonjour 👋
Je souhaite passer commande :

Client : ${client || "-"}
Téléphone : ${phone || "-"}
Adresse : ${address || "-"}
Ville : ${city || "-"}
Code postal : ${zip || "-"}

Articles :
${list}

Sous-total : ${formatXAF(subtotal)}
Livraison : ${shippingText}
Total : ${totalText}
Mode de paiement : ${payment}

Merci.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function Header({ onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-40 bg-beige/90 backdrop-blur ${scrolled ? "shadow-header" : ""}`} aria-label="En-tête principal">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-2" aria-label="Aller à l'accueil">
          <div className="h-8 w-8 rounded-xl bg-[var(--brand)]" />
          <span className="font-semibold">i60 Shop</span>
        </a>
        <nav aria-label="Navigation principale" className="hidden gap-6 md:flex">
          <a href="#details" className="hover:underline">Détails</a>
          <a href="#commande" className="hover:underline">Commander</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="btn btn-outline" aria-label="Ouvrir WhatsApp pour discuter">WhatsApp</a>
          <button onClick={onCartOpen} className="btn btn-primary" aria-label="Ouvrir le panier">Voir le panier</button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onBuyNow }) {
  return (
    <section className="relative isolate" aria-label="Section de mise en avant">
      <div className="absolute inset-0 -z-10 bg-center bg-cover" style={{ backgroundImage: `url(${PRODUCT.images[0]})` }} role="img" aria-label="Montre i60 Suit Max" />
      <div className="absolute inset-0 -z-10 bg-white/60" />
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="max-w-2xl">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-extrabold tracking-tight md:text-5xl">
            {PRODUCT.name}
          </motion.h1>
          <p className="mt-3 text-lg text-gray-700">{PRODUCT.short}</p>
          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-bold text-[var(--brand)]">{formatXAF(PRODUCT.price)}</span>
            <span className="text-lg text-gray-500 line-through">{formatXAF(PRODUCT.oldPrice)}</span>
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-sm text-white">
              -{Math.round(((PRODUCT.oldPrice - PRODUCT.price) / PRODUCT.oldPrice) * 100)}%
            </span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.button whileTap={{ scale: 0.98 }} onClick={onBuyNow} className="btn btn-primary" aria-label="Acheter maintenant">Acheter maintenant</motion.button>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="btn btn-soft" aria-label="Contacter sur WhatsApp">Discuter sur WhatsApp</a>
            <a href="#details" className="btn btn-outline" aria-label="Voir les détails">En savoir plus</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ onAdd }) {
  const [active, setActive] = useState(0);
  return (
    <section id="details" className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div>
          <img src={PRODUCT.images[active]} alt={`i60 Suit Max image ${active + 1}`} className="w-full rounded-2xl bg-white object-cover shadow-sm" />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {PRODUCT.images.map((src, i) => (
              <button key={src} onClick={() => setActive(i)} className={`rounded-xl border ${i === active ? "border-[var(--brand)]" : "border-transparent opacity-75 hover:opacity-100"}`} aria-label={`Afficher l'image ${i + 1}`}>
                <img src={src} alt={`Miniature ${i + 1} de la i60 Suit Max`} className="h-20 w-full rounded-xl object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{PRODUCT.name}</h2>
          <p className="mt-2 text-gray-700">{PRODUCT.short}</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-[var(--brand)]">{formatXAF(PRODUCT.price)}</span>
            <span className="text-gray-500 line-through">{formatXAF(PRODUCT.oldPrice)}</span>
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-xs text-white">
              -{Math.round(((PRODUCT.oldPrice - PRODUCT.price) / PRODUCT.oldPrice) * 100)}%
            </span>
          </div>
          <div className="mt-6 flex gap-3">
            <button onClick={() => onAdd()} className="btn btn-primary" aria-label="Ajouter au panier">Ajouter au panier</button>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="btn btn-outline" aria-label="Commander via WhatsApp">Commander via WhatsApp</a>
          </div>
          <ul className="mt-6 list-disc space-y-1 pl-5 text-sm text-gray-700">
            <li>Écran couleur haute résolution</li>
            <li>Notifications d'appels et messages</li>
            <li>Suivi santé (cardio, sommeil, sport)</li>
            <li>Batterie longue durée</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function CartDrawer({ open, onClose, cart, setCart }) {
  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.qty, 0), [cart]);
  const updateQty = (id, delta) => {
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it)).filter((it) => it.qty > 0));
  };
  const removeItem = (id) => setCart((prev) => prev.filter((it) => it.id !== id));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-black/30" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true" />
          <motion.aside className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-xl" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.25 }} role="dialog" aria-label="Panier">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <h3 className="text-lg font-semibold">Votre panier</h3>
              <button onClick={onClose} className="btn btn-outline" aria-label="Fermer le panier">Fermer</button>
            </div>
            <div className="max-h-[55%] overflow-auto p-5">
              {cart.length === 0 ? (
                <p className="text-gray-600">Votre panier est vide.</p>
              ) : (
                cart.map((it) => (
                  <div key={it.id} className="mb-4 flex items-center gap-4">
                    <img src={PRODUCT.images[0]} alt="i60 Suit Max" className="h-16 w-16 rounded-lg bg-white object-cover" />
                    <div className="flex-1">
                      <div className="font-medium">{it.name}</div>
                      <div className="text-sm text-gray-600">{formatXAF(it.price)}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <button className="btn btn-outline" onClick={() => updateQty(it.id, -1)} aria-label="Diminuer la quantité">−</button>
                        <span aria-live="polite" className="min-w-8 text-center">{it.qty}</span>
                        <button className="btn btn-outline" onClick={() => updateQty(it.id, 1)} aria-label="Augmenter la quantité">+</button>
                        <button className="btn btn-soft ml-2" onClick={() => removeItem(it.id)} aria-label="Supprimer l'article">Supprimer</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="space-y-2 border-t px-5 py-4">
              <div className="flex justify-between text-sm">
                <span>Sous-total</span>
                <span>{formatXAF(subtotal)}</span>
              </div>
              <a href="#commande" onClick={onClose} className="btn btn-primary w-full" aria-label="Passer à la commande">Passer la commande</a>
              <a href={buildWhatsAppMessage({ client: "", phone: "", address: "", city: "", zip: "", cart })} target="_blank" rel="noreferrer" className="btn btn-outline w-full" aria-label="Envoyer la commande sur WhatsApp">Envoyer la commande sur WhatsApp</a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function OrderForm({ cart, setCart }) {
  const [form, setForm] = useState({ fullname: "", email: "", phone: "", address: "", city: "", zip: "" });
  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.qty, 0), [cart]);
  const shipping = calcShipping(form.city);
  const total = shipping === null ? null : subtotal + shipping;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const waLink = buildWhatsAppMessage({ client: form.fullname, phone: form.phone, address: form.address, city: form.city, zip: form.zip, cart });

  const onSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Votre panier est vide.");
    if (!form.fullname || !form.phone || !form.address || !form.city) return alert("Merci de renseigner au minimum: nom, téléphone, adresse, ville.");
    alert("Votre commande va s'ouvrir dans WhatsApp. Vérifiez et envoyez le message.");
    window.open(waLink, "_blank", "noopener");
  };

  return (
    <section id="commande" className="mx-auto max-w-6xl px-4 pb-20 pt-8">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <h3 className="text-xl font-semibold">Formulaire de commande</h3>
          <p className="mt-1 text-sm text-gray-600">
            Douala, Yaoundé, Bafoussam : livraison 1000 FCFA, paiement en espèces à la livraison.
            Autres villes : paiement avant expédition, frais de livraison à discuter.
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="fullname">Nom complet</label>
              <input id="fullname" name="fullname" className="input" required value={form.fullname} onChange={handleChange} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" className="input" value={form.email} onChange={handleChange} />
              </div>
              <div>
                <label className="label" htmlFor="phone">Téléphone</label>
                <input id="phone" name="phone" className="input" required value={form.phone} onChange={handleChange} />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="address">Adresse</label>
              <input id="address" name="address" className="input" required value={form.address} onChange={handleChange} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="city">Ville</label>
                <input id="city" name="city" className="input" required value={form.city} onChange={handleChange} />
              </div>
              <div>
                <label className="label" htmlFor="zip">Code postal</label>
                <input id="zip" name="zip" className="input" value={form.zip} onChange={handleChange} />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn btn-primary" aria-label="Envoyer la commande sur WhatsApp">Envoyer sur WhatsApp</button>
              <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-outline" aria-label="Envoyer la commande sur WhatsApp (lien direct)">Lien direct WhatsApp</a>
            </div>
          </form>
        </div>
        <div className="md:col-span-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h4 className="font-semibold">Récapitulatif</h4>
            <div className="mt-3 space-y-2">
              {cart.length === 0 ? <p className="text-sm text-gray-600">Aucun article.</p> : cart.map((it) => (
                <div key={it.id} className="flex items-center justify-between">
                  <span className="text-sm">{it.name} × {it.qty}</span>
                  <span className="text-sm">{formatXAF(it.price * it.qty)}</span>
                </div>
              ))}
              <hr className="my-2" />
              <div className="flex items-center justify-between text-sm"><span>Sous-total</span><span>{formatXAF(subtotal)}</span></div>
              <div className="flex items-center justify-between text-sm"><span>Livraison</span><span>{shipping === null ? "À discuter" : formatXAF(shipping)}</span></div>
              <div className="flex items-center justify-between font-semibold"><span>Total</span><span>{shipping === null ? `${formatXAF(subtotal)} + livraison` : formatXAF(total)}</span></div>
              <div className="pt-3 text-xs text-gray-600">Mode de paiement : {isLocalCity(form.city) ? "Espèces à la livraison (COD)" : "Paiement avant expédition"}</div>
            </div>
          </div>
          <div id="contact" className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
            <h4 className="font-semibold">Contact & horaires</h4>
            <p className="mt-2 text-sm text-gray-700">
              WhatsApp : <a className="underline" href={`https://wa.me/${WHATSAPP_NUMBER}`}>+{WHATSAPP_NUMBER}</a><br />Horaires : Lun–Sam, 9h–18h
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const addToCart = () => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === PRODUCT.id);
      if (exists) return prev.map((p) => (p.id === PRODUCT.id ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { id: PRODUCT.id, name: PRODUCT.name, price: PRODUCT.price, qty: 1 }];
    });
    setCartOpen(true);
  };
  return (
    <div className="min-h-screen">
      <Header onCartOpen={() => setCartOpen(true)} />
      <Hero onBuyNow={addToCart} />
      <ProductCard onAdd={addToCart} />
      <OrderForm cart={cart} setCart={setCart} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} setCart={setCart} />
      <footer className="bg-white"><div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600">© {new Date().getFullYear()} i60 Shop — Tous droits réservés.</div></footer>
    </div>
  );
}
