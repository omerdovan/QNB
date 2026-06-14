import { useState, useRef, useEffect } from "react";
import {
  Compass, Sun, Moon, Info, RotateCcw, Check, Sparkles, Play, Square,
  PiggyBank, Heart, Home, GraduationCap, Baby, Wallet, Cat, Plane,
  TrendingUp, Coffee, ChevronRight, Clock, Mic, Car, Volume2, VolumeX,
  Send, Target, ArrowRight, Zap, Bell, ShoppingCart, Users, ShieldCheck,
  CreditCard, ArrowLeftRight, Banknote, Landmark, Bus, UtensilsCrossed,
  ShoppingBag, Share2, Palmtree,
} from "lucide-react";

/* ============================================================
   FLUX — Hayata uyum sağlayan bankacılık (Final Merged MVP)
   Tasarım ilkesi: "Çıkarımı uygula, anlatma."
   Tek dosya · default export · framer-motion/localStorage yok
   QNBEYOND brand colors: #0033A0 navy, #5B21B6 purple
   ============================================================ */

const C = {
  // QNBEYOND brand
  navy: "#0033A0",
  purple: "#5B21B6",
  navyDeep: "#0a1f5c",
  // Surface
  bg: "#FFFFFF",
  ink: "#0E1116",
  heading: "#0f1a45",
  body: "#475569",
  label: "#1e3a8a",
  muted: "#64748B",
  faint: "#94A3B8",
  line: "#E2E8F0",
  surface: "#F8FAFC",
  surfaceAlt: "#F0F4FF",
  surfacePurple: "#F5F3FF",
  // Accents
  mint: "#10B981",
  mintSoft: "#ECFDF5",
  amber: "#F59E0B",
  danger: "#DC2626",
  // Brand gradients (QNB)
  grad: "linear-gradient(135deg,#0033A0 0%,#5B21B6 100%)",
  gradSoft: "linear-gradient(160deg,#EEF2FF 0%,#F5F3FF 60%,#ECFDF5 100%)",
  gradDeep: "linear-gradient(180deg,#0a1f5c 0%,#1e1a4d 100%)",
};

const fmt = (n) => Math.round(n).toLocaleString("tr-TR");
const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const addMonths = (n) => {
  const d = new Date(2026, 5, 1); // Haz 2026
  d.setMonth(d.getMonth() + Math.max(0, Math.round(n)));
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

/* ---------- Stage data (Ela 19 → 26 → 34) ---------- */
const STAGES = {
  19: {
    label: "Öğrenci",
    greeting: "Merhaba Ela",
    sub: "Kampüs hayatı · ilk birikim",
    balance: 4250,
    flex: 2400,
    netLabel: "Aylık ort. gelir (burs + part-time)",
    net: 9000,
    treeLevel: 1,
    accountName: "Vadesiz TL · Öğrenci",
    iban: "TR** **** **** **34 5678",
    transactions: [
      { id: "t1", label: "Spotify Premium", date: "11 Haz", amount: -29, icon: Sparkles },
      { id: "t2", label: "Kampüs kantini", date: "11 Haz", amount: -85, icon: Coffee },
      { id: "t3", label: "KYK bursu", date: "10 Haz", amount: 3500, icon: Wallet },
      { id: "t4", label: "Kitabevi", date: "9 Haz", amount: -240, icon: GraduationCap },
    ],
    goals: {
      "İlk Birikim": { saved: 1800, target: 10000, monthly: 600, icon: PiggyBank },
      "Acil Fon": { saved: 900, target: 15000, monthly: 400, icon: Wallet },
    },
    cards: [
      {
        id: "budget19", icon: Wallet, kind: "default",
        title: "Sana uygun bir bütçe hazır",
        value: "Kampüs harcamaların düzenli görünüyor.",
        action: "Bütçeyi etkinleştir",
        savesTo: "İlk Birikim", boost: 1500,
        result: {
          title: "Öğrenci bütçen hazır",
          lines: ["İhtiyaç (kira · ulaşım · market): 1.200 ₺", "Keyfine: 700 ₺", "Birikim: 500 ₺"],
          note: "'İlk Birikim' hedefine bağlandı (+1.500 ₺).",
        },
        why: {
          signals: "Sık ve küçük kampüs/kafe harcamaları (MCC 5814, 5942), düzensiz ve düşük tutarlı KYK/burs yatışları.",
          inference: "Para yönetimine yeni başlıyorsun.",
          action: "Sana özel bütçe şablonu + ücretsiz transfer önerisi.",
          rule: "Bu öneri yalnızca harcama düzeninden çıkarıldı. İstediğin an geri alınır.",
        },
      },
      {
        id: "social19", icon: Users, kind: "social",
        title: "Senin gibi öğrencilerin %68'i…",
        value: "İstanbul'da 8.200+ öğrenci 'İlk Birikim' hedefi açtı. Sen de küçük başlayabilirsin.",
        action: "Aylık 200 ₺ ile başla",
        savesTo: "İlk Birikim", boost: 200,
        peer: { pct: 68, count: "8.200+", segment: "İstanbul · Öğrenci" },
        result: {
          title: "Aylık 200 ₺ otomatik birikim açık",
          lines: ["İlk transfer: 200 ₺ (anında)", "Sonraki: her ayın 5'i", "İstediğin zaman durdurabilirsin"],
          note: "Bu sayı, anonimleştirilmiş 8.200+ akran ortalamasından.",
        },
        why: {
          signals: "Profilin senin gibi (İstanbul · Öğrenci · burs alıcısı) 8.200+ kullanıcının verisiyle eşleşti.",
          inference: "Akranlarının çoğu küçük bir 'İlk Birikim' başlatmış.",
          action: "Aylık küçük bir transfer; tutarı sen belirlersin.",
          rule: "Akran verisi anonimleştirilmiştir; kimse senin verini, sen de kimsenin verisini göremezsin.",
        },
      },
      {
        id: "roundup19", icon: PiggyBank, kind: "default",
        title: "İlk birikimini başlatalım",
        value: "Her harcamada küçük bir yuvarlama — sen fark etmeden.",
        action: "Yuvarlamayı aç",
        savesTo: "İlk Birikim", boost: 800,
        result: {
          title: "Yuvarlama açık",
          lines: ["32 ₺ kahve → 33 ₺ (artanı biriktirir)", "47 ₺ market → 50 ₺", "Bu ay tahmini birikim: +85 ₺"],
          note: "Tutarlar küçük, tamamı senin. Tek dokunuşla kapatılır.",
        },
        why: {
          signals: "Düşük ama düzenli harcama temposu.",
          inference: "Küçük adımlarla birikim alışkanlığı kurulabilir.",
          action: "Her harcamayı bir üst liraya yuvarlayıp farkı biriktiririz.",
          rule: "Tutarlar küçük, tamamı senin. Tek dokunuşla kapatılır.",
        },
      },
    ],
    suggested: [
      "İlk Birikim hedefime ne zaman ulaşırım?",
      "Bu ay nereye fazla harcadım?",
      "Öğrenciye uygun bir kart var mı?",
    ],
  },
  26: {
    label: "İlk iş + çift",
    greeting: "Merhaba Ela",
    sub: "Düzenli maaş · ortak hayat",
    balance: 86400,
    flex: 19500,
    netLabel: "Aylık net maaş",
    net: 58000,
    treeLevel: 2,
    accountName: "Vadesiz TL · Maaş",
    iban: "TR** **** **** **34 5678",
    transactions: [
      { id: "t1", label: "Migros", date: "11 Haz", amount: -1240, icon: ShoppingCart },
      { id: "t2", label: "Çiçekçi · Karaköy", date: "10 Haz", amount: -450, icon: Heart },
      { id: "t3", label: "Mikla Restoran", date: "10 Haz", amount: -2800, icon: UtensilsCrossed },
      { id: "t4", label: "Maaş yatırıldı", date: "1 Haz", amount: 58000, icon: Wallet },
    ],
    goals: {
      "Acil Fon": { saved: 38000, target: 90000, monthly: 6000, icon: Wallet },
      "Ortak Kumbara": { saved: 14000, target: 60000, monthly: 4000, icon: Heart },
      "Tatil": { saved: 14000, target: 45000, monthly: 3500, icon: Plane },
    },
    cards: [
      {
        id: "salary26", icon: TrendingUp, kind: "default",
        title: "İlk maaşın düzenli geliyor 🎉",
        value: "Maaşını 50/30/20 olarak bölüp ilk acil fonunu başlatalım.",
        action: "Otomatik bölmeyi aç",
        savesTo: "Acil Fon", boost: 8000,
        result: {
          title: "Maaşın bölündü · 50/30/20",
          lines: ["İhtiyaç: 29.000 ₺", "İstek: 17.400 ₺", "Birikim: 11.600 ₺"],
          note: "'Acil Fon' başlatıldı (+8.000 ₺). Oranları sen değiştirebilirsin.",
        },
        why: {
          signals: "Yeni ve tekrarlayan maaş yatışı (bordro sinyali), yatış tutarında basamak değişimi, ulaşım/işe gidiş MCC'leri.",
          inference: "Düzenli gelir başladı.",
          action: "Maaşı ihtiyaç/istek/birikim olarak böler, BES'i tanıtır, acil fon hedefi açarız.",
          rule: "Oranları sen belirlersin; istediğinde durdurursun.",
        },
      },
      {
        id: "social26", icon: Users, kind: "social",
        title: "Senin gibi yeni evlenenlerin %70'i…",
        value: "İstanbul'da 12.400+ kişi şu an 'Acil Fon' oluşturuyor. Sen de ufak bir adımla başlayabilirsin.",
        action: "Aylık 500 ₺ ile başla",
        savesTo: "Acil Fon", boost: 500,
        peer: { pct: 70, count: "12.400+", segment: "İstanbul · Yeni evlenen" },
        result: {
          title: "Aylık 500 ₺ otomatik birikim açık",
          lines: ["İlk transfer: 500 ₺ (anında)", "Sonraki: her ayın 1'i, maaştan sonra", "Tutarı her zaman değiştirebilirsin"],
          note: "Bu sayı, anonimleştirilmiş 12.400+ akran ortalamasından.",
        },
        why: {
          signals: "Profilin senin gibi (İstanbul · 26 · ortak harcama paterni) 12.400+ kullanıcı ile eşleşti.",
          inference: "Akranlarının büyük çoğunluğu acil fon oluşturmuş.",
          action: "Maaş sonrası küçük, otomatik bir transfer; tutar senin elinde.",
          rule: "Akran verisi anonimleştirilmiştir; ne kim olduğun ne kimin olduğu paylaşılır.",
        },
      },
      {
        id: "couple26", icon: Heart, kind: "default",
        title: "İki kişilik bir düzen görüyoruz",
        value: "Ortak harcamalar için bir 'Ortak Kumbara' önerelim mi?",
        action: "Ortak Kumbara oluştur",
        savesTo: "Ortak Kumbara", boost: 6000,
        result: {
          title: "Ortak Kumbara kuruldu",
          lines: ["İkiniz de yatırabilirsiniz", "Ortak harcama görünümü açık", "İlk ortak hedef: Tatil"],
          note: "Kimin/neden olduğuna dair çıkarım yapmayız. Onay sende.",
        },
        why: {
          signals: "Ortak/eşli ödeme alışkanlıkları, tekrarlayan eşleşmiş işyerleri.",
          inference: "Ortak bir bütçe kuruluyor olabilir.",
          action: "İki kişilik ortak hedef kasası + ortak harcama görünümü.",
          rule: "Kimin/neden olduğuna dair çıkarım yapmayız; sadece ortak harcamayı görürüz. Onay sende.",
        },
      },
      {
        id: "dinner26", icon: Sparkles, kind: "default",
        title: "Bu akşam için bir şeyler planlıyor gibisin",
        value: "İstersen masa ve ulaşım hazır.",
        action: "Masa + ulaşım ayarla",
        result: {
          title: "Akşam planın hazır · yalnızca lojistik",
          lines: ["Masa: 20:30 (2 kişi)", "Ulaşım: çağrıldı", "Hesap bölüşme: hazır"],
          note: "İlişkin hakkında hiçbir çıkarım yapılmadı. Sınırı korumak özelliğin kendisi.",
        },
        why: {
          signals: "Aynı akşam çiçekçi + restoran harcaması.",
          inference: "Sadece lojistik bir ihtiyaç olabilir.",
          action: "Rezervasyon hatırlatması, ulaşım ve hesap bölüşme — yalnızca lojistik.",
          rule: "İlişkin hakkında hiçbir yorum yapmayız. Sınırı korumak özelliğin kendisi.",
        },
      },
    ],
    suggested: [
      "Acil Fon hedefime ne zaman ulaşırım?",
      "Maaşımı nasıl daha iyi bölerim?",
      "Tatil için ayda ne kadar ayırmalıyım?",
    ],
  },
  34: {
    label: "Ev + çocuk",
    greeting: "Merhaba Ela",
    sub: "Yeni ev · büyüyen aile",
    balance: 238500,
    flex: 26000,
    netLabel: "Hane aylık net gelir",
    net: 152000,
    treeLevel: 3,
    accountName: "Vadesiz TL · Hane",
    iban: "TR** **** **** **34 5678",
    transactions: [
      { id: "t1", label: "Bauhaus · Mobilya", date: "11 Haz", amount: -8400, icon: Home },
      { id: "t2", label: "LC Waikiki Çocuk", date: "10 Haz", amount: -1240, icon: Baby },
      { id: "t3", label: "Kırtasiye", date: "9 Haz", amount: -680, icon: GraduationCap },
      { id: "t4", label: "Maaş + Eş maaşı", date: "1 Haz", amount: 152000, icon: Wallet },
    ],
    goals: {
      "Acil Fon": { saved: 180000, target: 180000, monthly: 0, icon: Wallet },
      "Ev peşinatı": { saved: 696000, target: 1200000, monthly: 18000, icon: Home },
      "Eğitim Fonu": { saved: 35000, target: 250000, monthly: 4000, icon: GraduationCap },
    },
    cards: [
      {
        id: "home34", icon: Home, kind: "default",
        title: "Yeni bir eve taşınıyor olabilirsin",
        value: "Taşınma listesi ve fatura otomatik ödemesi hazır.",
        action: "Taşınma listesini aç",
        savesTo: "Ev peşinatı", boost: 24000,
        result: {
          title: "Taşınma listen hazır",
          lines: ["Elektrik · su · doğalgaz nakli", "Faturalarda otomatik ödeme", "İnternet taşıma + eşya sigortası"],
          note: "'Ev peşinatı'na +24.000 ₺ eklendi. Hepsi geri alınabilir.",
        },
        why: {
          signals: "Mobilya/ev market harcaması (MCC 5200/5712), abonelik kurulumu (MCC 4900), adrese bağlı yeni düzenli kira/kredi.",
          inference: "Taşınma / yerleşme sürecindesin.",
          action: "Taşınma kontrol listesi, faturalarda otomatik ödeme, eşya sigortası önerisi.",
          rule: "Sadece harcama türünden çıkarıldı; hepsi geri alınabilir.",
        },
      },
      {
        id: "social34", icon: Users, kind: "social",
        title: "Senin gibi genç ebeveynlerin %58'i…",
        value: "6.100+ aile 'Eğitim Fonu' oluşturuyor. Bu ay küçük bir adımla katılır mısın?",
        action: "Aylık 1.000 ₺ ile başla",
        savesTo: "Eğitim Fonu", boost: 1000,
        peer: { pct: 58, count: "6.100+", segment: "Türkiye · Genç ebeveyn" },
        result: {
          title: "Aylık 1.000 ₺ Eğitim Fonu açık",
          lines: ["İlk transfer: 1.000 ₺", "Sonraki: her ayın 5'i", "Yıllık öngörü: +12.000 ₺"],
          note: "Bu sayı, anonimleştirilmiş 6.100+ akran ortalamasından.",
        },
        why: {
          signals: "Profilin senin gibi (genç ebeveyn · çocuk harcamaları) 6.100+ kullanıcıyla eşleşti.",
          inference: "Akranların eğitim için erken biriktirmeye başlamış.",
          action: "Küçük bir aylık katkı; tutarı sen belirlersin.",
          rule: "Akran verisi anonimleştirilmiştir; veri kişiye bağlanmaz.",
        },
      },
      {
        id: "school34", icon: GraduationCap, kind: "default",
        title: "Okul sezonu yaklaşıyor",
        value: "Kırtasiye ve kıyafet için hazır bir liste oluşturduk.",
        action: "Listeyi gör",
        savesTo: "Eğitim Fonu", boost: 10000,
        result: {
          title: "Okula dönüş listesi",
          lines: ["Kırtasiye: 1.800 ₺", "Kıyafet: 3.200 ₺", "Kitap: 2.400 ₺  ·  Toplam 7.400 ₺"],
          note: "İstersen 3 takside böleriz. 'Eğitim Fonu'na +10.000 ₺.",
        },
        why: {
          signals: "Çocuk alt hesabı / yaş sinyali + Ağustos + kırtasiye harcaması.",
          inference: "Bilinen, her yıl tekrarlayan bir hazırlık dönemi.",
          action: "Hazır bütçe listesi + isteğe bağlı taksitlendirme.",
          rule: "Mevsimsel ve açık bir ihtiyaç; istemezsen tek dokunuşla kaldırılır.",
        },
      },
    ],
    suggested: [
      "Ev peşinatına ne zaman ulaşırım?",
      "Çocuğum için eğitim fonunu nasıl büyütürüm?",
      "Bu ay bütçemi nasıl yönetmeliyim?",
    ],
  },
};

const ORDER = [19, 26, 34];

/* ---------- What-If chips ---------- */
const CHIPS = [
  { id: "kedi", label: "Kedi alırsam", icon: Cat, monthly: -900 },
  { id: "tatil", label: "Tatile gidersem", icon: Plane, monthly: -3500 },
  { id: "araba", label: "Araba alırsam", icon: TrendingUp, monthly: -7500 },
  { id: "ev", label: "Ev kredisi", icon: Home, monthly: -18000 },
  { id: "kahve", label: "Her gün kahve", icon: Coffee, monthly: -2100 },
];

/* ---------- Invisible Savings scenarios ---------- */
const HOPTI_SCENARIOS = [
  { id: "coffee", icon: Coffee, title: "Tebrikler! Tasarrufun fark edildi",
    msg: "Bu hafta 3 kez kendi kahveni yaptın. 450 ₺'yi 'Tatil' hedefine taşıdık.",
    explain: "Dışarıda kahve harcaması yok · otomatik birikim kuralı devrede",
    amount: 450, short: "Evde kahve" },
  { id: "lunch", icon: UtensilsCrossed, title: "Ev yemeği tercihin fark edildi",
    msg: "4 gün üst üste evden yemek getirdin. 380 ₺'lik tasarrufu 'Tatil' hedefine ekledim.",
    explain: "Restoran harcaması düşük · yemek bütçesi optimize edildi",
    amount: 380, short: "Evden yemek" },
  { id: "transport", icon: Bus, title: "Sürdürülebilir seçim ödüllendirildi",
    msg: "Bu hafta 5 kez toplu taşıma kullandın, taksi tercih etmedin. 120 ₺'yi 'Tatil'e aktardım.",
    explain: "Taksi harcaması yok · ulaşım paternin olumlu",
    amount: 120, short: "Toplu taşıma" },
];

/* ============================================================
   Life Tree — grows with stage
   ============================================================ */
function LifeTree({ level, bloom }) {
  const on = (min) => (level >= min ? 1 : 0);
  const grow = (min) => (level >= min ? "scale(1)" : "scale(0.2)");
  const leaf = (cx, cy, r, fill, min, delay = 0) => (
    <circle cx={cx} cy={cy} r={r} fill={fill}
      style={{
        opacity: on(min), transform: grow(min),
        transformBox: "fill-box", transformOrigin: "center",
        transition: `all 700ms cubic-bezier(.34,1.4,.5,1) ${delay}ms`,
      }} />
  );
  return (
    <svg viewBox="0 0 320 250" width="100%" height="100%" role="img" aria-label="Hayat Ağacı">
      <defs>
        <linearGradient id="trunk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B6F47" /><stop offset="1" stopColor="#5A4530" />
        </linearGradient>
        <linearGradient id="leafGrad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E40AF" /><stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
        <linearGradient id="leafGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B82F6" /><stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="38%" r="60%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="232" rx="118" ry="12" fill="#0E1116" opacity="0.06" />
      <rect x="0" y="0" width="320" height="250" fill="url(#halo)" />
      <path d="M152 232 C150 196 150 170 156 150 L164 150 C170 170 170 196 168 232 Z" fill="url(#trunk)" />
      <path d="M160 168 C132 156 120 150 104 146" stroke="url(#trunk)" strokeWidth="7" strokeLinecap="round" fill="none"
        style={{ opacity: on(2), transition: "opacity 600ms ease 120ms" }} />
      <path d="M160 176 C188 166 204 162 220 160" stroke="url(#trunk)" strokeWidth="6" strokeLinecap="round" fill="none"
        style={{ opacity: on(3), transition: "opacity 600ms ease 120ms" }} />
      {leaf(160, 118, 34, "url(#leafGrad1)", 1, 0)}
      {leaf(138, 130, 26, "url(#leafGrad2)", 1, 60)}
      {leaf(182, 128, 28, "url(#leafGrad2)", 1, 90)}
      {leaf(160, 100, 24, "#A78BFA", 1, 120)}
      {leaf(106, 132, 26, "url(#leafGrad1)", 2, 0)}
      {leaf(90, 120, 20, "url(#leafGrad2)", 2, 80)}
      {leaf(122, 112, 22, "#A78BFA", 2, 120)}
      {leaf(150, 92, 6, "#F59E0B", 2, 200)}
      {leaf(176, 108, 5, "#F59E0B", 2, 260)}
      {leaf(220, 146, 26, "url(#leafGrad1)", 3, 0)}
      {leaf(238, 134, 20, "url(#leafGrad2)", 3, 80)}
      {leaf(206, 124, 22, "#A78BFA", 3, 120)}
      {leaf(196, 104, 16, "url(#leafGrad2)", 3, 160)}
      {leaf(132, 142, 5, "#10B981", 3, 220)}
      {leaf(210, 156, 5, "#10B981", 3, 260)}
      {/* sapling (child) — lvl3 */}
      <g style={{ opacity: on(3), transition: "opacity 700ms ease 300ms" }}>
        <path d="M250 232 C249 218 249 210 251 202 L255 202 C257 210 257 218 256 232 Z" fill="url(#trunk)" />
        {leaf(253, 196, 14, "url(#leafGrad2)", 3, 320)}
        {leaf(243, 200, 9, "#A78BFA", 3, 360)}
      </g>
      {bloom && (
        <circle cx="160" cy="96" r="7" fill="#5B21B6" opacity="0">
          <animate attributeName="r" from="2" to="40" dur="900ms" fill="freeze" />
          <animate attributeName="opacity" from="0.5" to="0" dur="900ms" fill="freeze" />
        </circle>
      )}
    </svg>
  );
}

/* ============================================================
   Main App
   ============================================================ */
export default function FluxApp() {
  const [stage, setStage] = useState(19);
  const [env, setEnv] = useState("silent"); // silent | loud | car
  const [tab, setTab] = useState("home");      // home | account | whatif | assistant
  const [dismissed, setDismissed] = useState({});
  const [accepted, setAccepted] = useState({});
  const [why, setWhy] = useState(null);
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState(null);
  const [bloom, setBloom] = useState(false);
  const [drag, setDrag] = useState(0);
  const [dragId, setDragId] = useState(null);

  // Goals state per stage (reset on stage change for clean demo)
  const initGoals = () => {
    const g = {};
    for (const s of ORDER) {
      g[s] = {};
      for (const [name, v] of Object.entries(STAGES[s].goals)) {
        g[s][name] = { saved: v.saved, target: v.target, monthly: v.monthly };
      }
    }
    return g;
  };
  const [goalState, setGoalState] = useState(initGoals);

  // Hopti (Invisible Savings) tracking
  const [hoptiTotal, setHoptiTotal] = useState(0);
  const [hoptiTransfers, setHoptiTransfers] = useState([]);
  const [lastHoptiId, setLastHoptiId] = useState(null);

  // Roadmap + what-if
  const [roadGoal, setRoadGoal] = useState(null);
  const [extra, setExtra] = useState(0);
  const [picked, setPicked] = useState([]);

  // Assistant (live AI)
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [bff, setBff] = useState("08");
  const chatEnd = useRef(null);

  const [demo, setDemo] = useState(false);
  const timers = useRef([]);
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => clearTimers(), []);
  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, aiLoading]);

  const S = STAGES[stage];
  const G = goalState[stage];
  const liveCards = S.cards.filter((c) => !dismissed[c.id] && !accepted[c.id]);
  const loud = env === "loud";
  const goalPct = (name) => {
    const g = G[name]; if (!g) return 0;
    return Math.min(100, Math.round((g.saved / g.target) * 100));
  };

  const changeStage = (s) => {
    setStage(s); setDrag(0); setDragId(null); setRoadGoal(null); setExtra(0);
    setBloom(true);
    timers.current.push(setTimeout(() => setBloom(false), 950));
  };

  const fireToast = (text, scenario) => {
    setToast({ text, scenario });
    timers.current.push(setTimeout(() => setToast(null), 8000));
  };

  /* ---------- Card actions ---------- */
  const acceptCard = (card) => {
    setAccepted((a) => ({ ...a, [card.id]: true }));
    setDrag(0); setDragId(null);
    if (card.savesTo && card.boost) {
      setGoalState((gs) => {
        const next = structuredClone(gs);
        const g = next[stage][card.savesTo];
        if (g) g.saved = Math.min(g.target, g.saved + card.boost);
        return next;
      });
      setBloom(true);
      timers.current.push(setTimeout(() => setBloom(false), 900));
    }
    if (card.result) setResult({ ...card.result, cardId: card.id, savesTo: card.savesTo, boost: card.boost });
  };

  const dismissCard = (card) => {
    setDismissed((d) => ({ ...d, [card.id]: true }));
    setDrag(0); setDragId(null);
  };

  const undoCard = (cardId, savesTo, boost) => {
    setAccepted((a) => { const n = { ...a }; delete n[cardId]; return n; });
    if (savesTo && boost) {
      setGoalState((gs) => {
        const next = structuredClone(gs);
        const g = next[stage][savesTo];
        if (g) g.saved = Math.max(0, g.saved - boost);
        return next;
      });
    }
    setResult(null);
  };

  const resetCards = () => { setAccepted({}); setDismissed({}); setGoalState(initGoals()); setHoptiTotal(0); setHoptiTransfers([]); };

  /* ---------- Swipe ---------- */
  const startX = useRef(0);
  const onDown = (e, id) => { startX.current = e.clientX; setDragId(id); };
  const onMove = (e) => { if (dragId !== null) setDrag(e.clientX - startX.current); };
  const onUp = (card) => {
    if (dragId === null) return;
    if (drag > 90) acceptCard(card);
    else if (drag < -90) dismissCard(card);
    else { setDrag(0); setDragId(null); }
  };

  /* ---------- Invisible Savings (Hopti) ---------- */
  const fireInvisibleSavings = () => {
    const pool = HOPTI_SCENARIOS.filter((s) => s.id !== lastHoptiId);
    const sc = pool[Math.floor(Math.random() * pool.length)] || HOPTI_SCENARIOS[0];
    setLastHoptiId(sc.id);
    setHoptiTotal((t) => t + sc.amount);
    setHoptiTransfers((arr) => [{ id: `${sc.id}-${Date.now()}`, label: `Hopti · ${sc.short}`, amount: sc.amount }, ...arr]);
    // also reflect in tatil/birikim if available
    const targetGoal = G["Tatil"] ? "Tatil" : G["İlk Birikim"] ? "İlk Birikim" : Object.keys(G)[0];
    setGoalState((gs) => {
      const next = structuredClone(gs);
      const g = next[stage][targetGoal];
      if (g) g.saved = Math.min(g.target, g.saved + sc.amount);
      return next;
    });
    setBloom(true);
    timers.current.push(setTimeout(() => setBloom(false), 900));
    fireToast(sc.msg, sc);
  };

  const undoLastHopti = () => {
    if (hoptiTransfers.length === 0) { setToast(null); return; }
    const last = hoptiTransfers[0];
    setHoptiTotal((t) => Math.max(0, t - last.amount));
    setHoptiTransfers((arr) => arr.slice(1));
    const targetGoal = G["Tatil"] ? "Tatil" : G["İlk Birikim"] ? "İlk Birikim" : Object.keys(G)[0];
    setGoalState((gs) => {
      const next = structuredClone(gs);
      const g = next[stage][targetGoal];
      if (g) g.saved = Math.max(0, g.saved - last.amount);
      return next;
    });
    setToast(null);
  };

  /* ---------- Roadmap math ---------- */
  const road = (() => {
    const name = roadGoal || Object.keys(G).find((n) => goalPct(n) < 100) || Object.keys(G)[0];
    const g = G[name];
    const remaining = Math.max(0, g.target - g.saved);
    const perMonth = (g.monthly || 0) + extra;
    const months = perMonth > 0 ? Math.ceil(remaining / perMonth) : 0;
    const milestones = [25, 50, 75, 100].map((p) => {
      const need = Math.max(0, g.target * (p / 100) - g.saved);
      const m = perMonth > 0 ? Math.ceil(need / perMonth) : 0;
      return { p, reached: g.saved >= g.target * (p / 100), eta: addMonths(m), m };
    });
    return { name, g, remaining, perMonth, months, milestones, done: remaining <= 0 };
  })();

  /* ---------- What-If ---------- */
  const impact = picked.reduce((s, id) => s + (CHIPS.find((c) => c.id === id)?.monthly || 0), 0);
  const after = S.flex + impact;
  const ratio = Math.max(0, Math.min(1, after / S.flex));

  /* ---------- Assistant: live Claude ---------- */
  const sysPrompt = () => {
    const goalsTxt = Object.entries(G).map(([n, v]) =>
      `${n}: ${fmt(v.saved)}/${fmt(v.target)} ₺ (ayda ${fmt(v.monthly)} ₺)`).join("; ");
    return `Sen 'Flux' adlı bir mobil bankacılık asistanısın. Kullanıcı: Ela, ${stage} yaşında, "${S.label}" hayat evresinde. Bakiye ${fmt(S.balance)} ₺, ${S.netLabel.toLowerCase()} ${fmt(S.net)} ₺. Hedefler: ${goalsTxt}. Türkçe, sıcak ama abartısız, KISA (en fazla 3-4 cümle) yanıt ver. Proaktif ve şeffaf ol; gözetim hissi verme, kullanıcıyı kontrolde hissettir. Gerektiğinde somut sayı ve ayları kullan. Yatırım tavsiyesi yerine genel bilgi ver. Bugün Haziran 2026.`;
  };

  const sendMessage = async (text) => {
    const q = (text ?? input).trim();
    if (!q || aiLoading) return;
    const history = [...messages, { role: "user", content: q }];
    setMessages(history); setInput(""); setAiLoading(true);
    try {
      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 14000);
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
        body: JSON.stringify({
          model: "claude-sonnet-4-6", max_tokens: 1000,
          system: sysPrompt(),
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      clearTimeout(to);
      const data = await res.json();
      const reply = (data.content || []).map((b) => b.text || "").join("").trim();
      setMessages((m) => [...m, { role: "assistant", content: reply || fallbackFor(q) }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: fallbackFor(q) }]);
    } finally { setAiLoading(false); }
  };

  const fallbackFor = (q) => {
    if (/peşinat|ev/i.test(q))
      return `'Ev peşinatı'nda ${fmt(G["Ev peşinatı"]?.saved || 0)} ₺ birikti. Mevcut hızınla ~${road.months} ayda (${addMonths(road.months)}) tamamlanır. Ayda 5.000 ₺ daha eklersen birkaç ay öne çekebiliriz.`;
    if (/acil fon/i.test(q))
      return `Acil Fon hedefin iyi gidiyor. 'Ne Olur?' sekmesindeki yol haritasında ay ay ne zaman tamamlayacağını görebilirsin.`;
    if (/tatil/i.test(q))
      return `Tatil için ayda 3.500 ₺ ayırıyorsun. Kahve yuvarlamalarını da eklersek hedefe daha erken ulaşırsın.`;
    if (/harca/i.test(q))
      return `Bu ay en çok market ve ulaşıma harcadın; kafe harcamaların geçen aya göre biraz arttı. İstersen küçük bir yuvarlama ile farkı sessizce biriktirebilirim.`;
    return `Bunu birlikte çözelim. Hedeflerin ve harcama düzenine bakarak somut bir öneri hazırlayabilirim — 'Ne Olur?' sekmesindeki yol haritası iyi bir başlangıç olur.`;
  };

  /* ---------- Demo Mode ---------- */
  const startDemo = () => {
    clearTimers(); setDemo(true); setEnv("silent"); setTab("home");
    resetCards(); setMessages([]); setRoadGoal(null); setExtra(0); changeStage(19);
    const seq = [
      [1200, () => acceptCard(STAGES[19].cards[0])],
      [2600, () => setResult(null)],
      [3000, () => changeStage(26)],
      [4200, () => fireInvisibleSavings()],
      [6800, () => changeStage(34)],
      [8200, () => { setTab("whatif"); setRoadGoal("Ev peşinatı"); }],
      [9600, () => setExtra(5000)],
      [11200, () => { setEnv("car"); }],
      [13400, () => { setEnv("silent"); setTab("home"); setDemo(false); }],
    ];
    seq.forEach(([ms, fn]) => timers.current.push(setTimeout(fn, ms)));
  };
  const stopDemo = () => { clearTimers(); setDemo(false); };

  const ENVS = [
    { k: "silent", label: "Sessiz", Ic: VolumeX },
    { k: "loud", label: "Gürültülü", Ic: Volume2 },
    { k: "car", label: "Araç", Ic: Car },
  ];

  /* ============================================================ */
  return (
    <div style={{
      minHeight: "100%", background: "linear-gradient(135deg,#EEF2FF 0%,#F5F3FF 50%,#EEF2FF 100%)",
      display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "20px 12px",
      fontFamily: "ui-sans-serif,-apple-system,Segoe UI,Roboto,Inter,sans-serif",
      fontFeatureSettings: '"tnum" 1',
    }}>
      <div style={{
        width: "100%", maxWidth: 420, background: C.bg, borderRadius: 36,
        boxShadow: "0 40px 80px -20px rgba(91,33,182,.35), 0 16px 32px -12px rgba(0,51,160,.25)",
        overflow: "hidden", border: "8px solid #0a1f5c",
        position: "relative", display: "flex", flexDirection: "column", height: 860,
      }}>

        {/* Notch */}
        <div style={{ height: 26, display: "flex", justifyContent: "center", alignItems: "flex-end", background: "#0a1f5c" }}>
          <div style={{ width: 120, height: 22, background: "#000", borderRadius: 14 }} />
        </div>

        {/* TOP BAR */}
        <div style={{ padding: "10px 16px 6px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: C.grad, display: "grid", placeItems: "center" }}>
              <Compass size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: -0.3, color: C.heading }}>Flux</div>
              <div style={{ fontSize: 9.5, color: C.faint, marginTop: -1, letterSpacing: 0.3 }}>by QNBEYOND</div>
            </div>
          </div>
          <button onClick={demo ? stopDemo : startDemo}
            style={{
              display: "flex", alignItems: "center", gap: 6, border: "none",
              background: demo ? "#FEE2E2" : "#EEF2FF", color: demo ? C.danger : C.navy,
              padding: "7px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, cursor: "pointer",
              boxShadow: demo ? "0 0 0 3px rgba(220,38,38,.1)" : "0 0 0 3px rgba(0,51,160,.06)",
            }}>
            {demo ? <Square size={13} /> : <Play size={13} />}{demo ? "Durdur" : "Demo"}
          </button>
        </div>

        {/* Environment Mode */}
        <div style={{ padding: "0 16px 8px", display: "flex", alignItems: "center", gap: 8, background: "#fff", borderBottom: "1px solid " + C.line }}>
          <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: 0.5, color: C.faint, textTransform: "uppercase" }}>Ortam</span>
          <div style={{ display: "flex", gap: 4, flex: 1, background: C.surface, borderRadius: 999, padding: 3, border: "1px solid " + C.line }}>
            {ENVS.map(({ k, label, Ic }) => {
              const act = env === k;
              return (
                <button key={k} onClick={() => setEnv(k)} title={label}
                  style={{
                    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                    border: "none", background: act ? C.grad : "transparent", color: act ? "#fff" : C.muted,
                    padding: "6px 8px", borderRadius: 999, cursor: "pointer", fontSize: 11, fontWeight: 700,
                    transition: "all 280ms",
                  }}>
                  <Ic size={12} /> {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Context bar */}
        {env !== "silent" && (
          <div style={{
            margin: "8px 16px 0", borderRadius: 12, padding: "8px 11px", display: "flex",
            alignItems: "center", gap: 8, fontSize: 11.5, fontWeight: 600, lineHeight: 1.3,
            background: env === "car" ? "#EEF2FF" : "#FFF7ED",
            color: env === "car" ? C.navy : "#B5602F",
            border: "1px solid " + (env === "car" ? "#DCE3FF" : "#FED7AA"),
          }}>
            {env === "car" ? <Car size={15} /> : <Volume2 size={15} />}
            {env === "car"
              ? "Araç modu algılandı — eller serbest, sesli asistan açık."
              : "Gürültülü ortam — sesli yanıt kapalı, büyük dokunmatik."}
          </div>
        )}

        {/* ====================== BODY ====================== */}
        {env === "car" ? (
          <CarScreen
            S={S} G={G} goalPct={goalPct} liveCards={liveCards}
            acceptCard={acceptCard} setWhy={setWhy}
            messages={messages} aiLoading={aiLoading} sendMessage={sendMessage}
            chatEnd={chatEnd}
          />
        ) : (
          <div style={{ flex: 1, overflowY: "auto", padding: "10px 16px 16px" }}
            onPointerMove={onMove} onPointerUp={() => { const c = liveCards[0]; if (c) onUp(c); }}>

            {/* ------------------ HOME ------------------ */}
            {tab === "home" && (
              <>
                <div>
                  <div style={{ fontSize: 12.5, color: C.muted }}>{S.greeting} 👋</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: C.heading, letterSpacing: -1, marginTop: 2, lineHeight: 1 }}>{fmt(S.balance)} ₺</div>
                  <div style={{ fontSize: 11.5, color: C.faint, marginTop: 4 }}>{S.sub}</div>
                </div>

                {/* TIME MACHINE */}
                <div style={{ marginTop: 14, background: C.surface, borderRadius: 16, padding: 10, border: "1px solid " + C.line }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, fontSize: 10.5, fontWeight: 800, color: C.muted, letterSpacing: 0.4, textTransform: "uppercase" }}>
                    <Clock size={12} color={C.purple} /> Zaman Makinesi
                  </div>
                  <div style={{ position: "relative", display: "flex", background: "#fff", borderRadius: 12, padding: 4, border: "1px solid " + C.line }}>
                    <div style={{
                      position: "absolute", top: 4, bottom: 4, width: "calc(33.33% - 3px)",
                      left: `calc(${ORDER.indexOf(stage)} * 33.33% + 2px)`, background: C.grad, borderRadius: 9,
                      transition: "left 380ms cubic-bezier(.34,1.3,.5,1)",
                      boxShadow: "0 2px 8px rgba(91,33,182,.25)",
                    }} />
                    {ORDER.map((s) => (
                      <button key={s} onClick={() => changeStage(s)}
                        style={{ position: "relative", flex: 1, border: "none", background: "transparent", padding: "8px 2px", cursor: "pointer", textAlign: "center" }}>
                        <div style={{ fontSize: 15, fontWeight: 800, color: stage === s ? "#fff" : C.heading, transition: "color 300ms" }}>{s}</div>
                        <div style={{ fontSize: 9.5, fontWeight: 600, color: stage === s ? "rgba(255,255,255,.85)" : C.faint, transition: "color 300ms" }}>{STAGES[s].label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* LIFE TREE + goal pills */}
                <div style={{ marginTop: 14, background: C.gradSoft, borderRadius: 20, padding: "8px 8px 4px", position: "relative", overflow: "hidden", border: "1px solid " + C.line }}>
                  <div style={{ position: "absolute", top: 12, left: 14, fontSize: 11, fontWeight: 800, color: C.purple, letterSpacing: 0.4, textTransform: "uppercase" }}>Hayat Ağacı</div>
                  <div style={{ height: 188 }}><LifeTree level={S.treeLevel} bloom={bloom} /></div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "0 6px 8px" }}>
                    {Object.entries(G).map(([name, g]) => {
                      const I = STAGES[stage].goals[name].icon; const pct = goalPct(name);
                      return (
                        <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.9)", borderRadius: 999, padding: "5px 11px 5px 9px", border: "1px solid " + C.line }}>
                          <I size={13} color={C.navy} />
                          <span style={{ fontSize: 11, fontWeight: 700, color: C.heading }}>{name}</span>
                          <span style={{ fontSize: 11, fontWeight: 800, color: pct >= 100 ? C.mint : C.purple, transition: "color 300ms" }}>%{pct}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* INVISIBLE SAVINGS / HOPTI */}
                {stage !== 19 && (
                  <button onClick={fireInvisibleSavings}
                    style={{
                      marginTop: 12, width: "100%", border: "1px dashed " + C.purple,
                      background: "linear-gradient(135deg,#F5F3FF 0%,#FAF5FF 100%)",
                      borderRadius: 14, padding: loud ? "15px 14px" : "12px 14px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 10, textAlign: "left",
                    }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(91,33,182,.12)", display: "grid", placeItems: "center" }}>
                      <Sparkles size={16} color={C.purple} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: loud ? 14 : 12.5, fontWeight: 700, color: C.heading, lineHeight: 1.3 }}>Hopti — Görünmez Birikim</div>
                      <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>
                        {hoptiTotal > 0 ? `Bugüne kadar +${fmt(hoptiTotal)} ₺ · ${hoptiTransfers.length} katkı` : "Bugün senin adına ne yaptık?"}
                      </div>
                    </div>
                    <ChevronRight size={16} color={C.faint} />
                  </button>
                )}

                {/* PROACTIVE CARDS */}
                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 800, color: C.muted, marginBottom: 8, letterSpacing: 0.4, textTransform: "uppercase" }}>Senin için hazırladıklarımız</div>
                  {liveCards.length === 0 ? (
                    <div style={{ background: C.surface, border: "1px solid " + C.line, borderRadius: 16, padding: 18, textAlign: "center" }}>
                      <div style={{ fontSize: 13.5, color: C.heading, fontWeight: 600 }}>Şimdilik hepsi bu.</div>
                      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Hayatın değiştikçe yenileri burada belirir.</div>
                      <button onClick={resetCards}
                        style={{ marginTop: 10, border: "none", background: "transparent", color: C.purple, fontWeight: 700, fontSize: 12.5, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <RotateCcw size={13} /> Kartları geri getir
                      </button>
                    </div>
                  ) : (
                    <div style={{ position: "relative", height: loud ? 240 : 220 }}>
                      {liveCards.slice(0, 3).map((card, i) => {
                        const top = i === 0; const I = card.icon;
                        const tx = top ? drag : 0; const rot = top ? drag / 28 : 0;
                        const isSocial = card.kind === "social";
                        return (
                          <div key={card.id} onPointerDown={top ? (e) => onDown(e, card.id) : undefined}
                            style={{
                              position: "absolute", left: 0, right: 0, top: i * 8,
                              transform: `translateX(${tx}px) translateY(${i * 6}px) rotate(${rot}deg) scale(${1 - i * 0.04})`,
                              transition: dragId === card.id ? "none" : "transform 320ms cubic-bezier(.34,1.2,.5,1)",
                              zIndex: 10 - i, touchAction: "pan-y",
                              background: "#fff",
                              border: "1px solid " + (isSocial ? "rgba(91,33,182,.25)" : C.line),
                              borderRadius: 18,
                              boxShadow: top ? "0 12px 28px rgba(14,17,22,.10)" : "0 4px 12px rgba(14,17,22,.05)",
                              padding: 16, cursor: top ? "grab" : "default",
                            }}>
                            {top && drag > 40 && <div style={{ position: "absolute", top: 14, right: 14, color: C.mint, fontWeight: 800, fontSize: 11, background: C.mintSoft, padding: "3px 9px", borderRadius: 6, border: "1px solid " + C.mint }}>KABUL ✓</div>}
                            {top && drag < -40 && <div style={{ position: "absolute", top: 14, left: 14, color: C.faint, fontWeight: 800, fontSize: 11, background: C.surface, padding: "3px 9px", borderRadius: 6, border: "1px solid " + C.line }}>KAPAT</div>}

                            {/* Social proof header (peer stats) */}
                            {isSocial && card.peer && (
                              <div style={{
                                display: "flex", alignItems: "center", justifyContent: "space-between",
                                background: "linear-gradient(90deg,rgba(91,33,182,.10),rgba(0,51,160,.05))",
                                border: "1px solid rgba(91,33,182,.2)", borderRadius: 10, padding: "7px 10px", marginBottom: 10,
                              }}>
                                <div>
                                  <div style={{ fontSize: 8.5, fontWeight: 800, color: C.navy, letterSpacing: 0.3, textTransform: "uppercase" }}>Akran ortalaması</div>
                                  <div style={{ fontSize: 18, fontWeight: 800, color: C.purple, lineHeight: 1, marginTop: 2 }}>%{card.peer.pct}</div>
                                </div>
                                <div style={{ textAlign: "right" }}>
                                  <div style={{ fontSize: 8.5, color: C.muted }}>Segment</div>
                                  <div style={{ fontSize: 10, fontWeight: 700, color: C.label, marginTop: 1 }}>{card.peer.segment}</div>
                                  <div style={{ fontSize: 9.5, color: C.muted, marginTop: 1 }}>{card.peer.count} kişi</div>
                                </div>
                              </div>
                            )}

                            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
                              <div style={{ width: 32, height: 32, borderRadius: 10, background: isSocial ? "rgba(91,33,182,.10)" : "rgba(0,51,160,.08)", display: "grid", placeItems: "center" }}>
                                <I size={16} color={isSocial ? C.purple : C.navy} />
                              </div>
                              <div style={{ fontSize: loud ? 15 : 13.5, fontWeight: 700, color: C.heading, lineHeight: 1.25 }}>{card.title}</div>
                            </div>
                            <div style={{ fontSize: loud ? 13 : 12, color: C.muted, lineHeight: 1.45, minHeight: 36 }}>{card.value}</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                              <button onClick={() => acceptCard(card)}
                                style={{
                                  flex: 1, border: "none", background: C.grad, color: "#fff",
                                  padding: loud ? "13px 12px" : "10px 12px", borderRadius: 11,
                                  fontWeight: 700, fontSize: loud ? 14 : 12.5, cursor: "pointer",
                                  boxShadow: "0 4px 12px rgba(91,33,182,.25)",
                                }}>
                                {card.action}
                              </button>
                              <button onClick={() => setWhy({ title: card.title, why: card.why })} title="Neden bu?"
                                style={{ border: "1px solid " + C.line, background: "#fff", padding: loud ? "13px 12px" : "10px 11px", borderRadius: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, color: C.muted, fontSize: 11.5, fontWeight: 700 }}>
                                <Info size={13} /> Neden bu?
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ------------------ ACCOUNT (bank legitimacy) ------------------ */}
            {tab === "account" && (
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.heading, letterSpacing: -0.5 }}>Hesabım</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Bankacılık temellerin, sade ve tanıdık.</div>

                {/* Account Card */}
                <div style={{ marginTop: 14, background: C.grad, borderRadius: 18, padding: 16, color: "#fff", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, background: "rgba(255,255,255,.08)", borderRadius: 999 }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 12, opacity: 0.8 }}>{S.accountName}</div>
                      <div style={{ fontSize: 10.5, opacity: 0.6, marginTop: 2 }}>{S.iban}</div>
                    </div>
                    <Share2 size={16} style={{ opacity: 0.6 }} />
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <div style={{ fontSize: 10.5, opacity: 0.7, textTransform: "uppercase", letterSpacing: 0.4, fontWeight: 700 }}>Kullanılabilir Bakiye</div>
                    <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.8, marginTop: 2 }}>{fmt(S.balance)} ₺</div>
                  </div>
                </div>

                {/* Quick actions */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
                  {[
                    { label: "Transfer", Ic: ArrowLeftRight },
                    { label: "ATM", Ic: Banknote },
                    { label: "Kartlarım", Ic: CreditCard },
                  ].map(({ label, Ic }) => (
                    <button key={label} style={{
                      background: "#fff", border: "1px solid " + C.line, borderRadius: 14,
                      padding: "12px 6px", display: "flex", flexDirection: "column",
                      alignItems: "center", gap: 6, cursor: "pointer",
                    }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: C.surfaceAlt, display: "grid", placeItems: "center" }}>
                        <Ic size={17} color={C.navy} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: C.label }}>{label}</span>
                    </button>
                  ))}
                </div>

                {/* Recent transactions */}
                <div style={{ marginTop: 16, background: "#fff", border: "1px solid " + C.line, borderRadius: 16, overflow: "hidden" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 14px", borderBottom: "1px solid " + C.line }}>
                    <span style={{ fontSize: 11, fontWeight: 800, color: C.navy, letterSpacing: 0.4, textTransform: "uppercase" }}>Son Hareketler</span>
                    <span style={{ fontSize: 11, color: C.purple, fontWeight: 700 }}>Tümü</span>
                  </div>
                  {S.transactions.map((t) => {
                    const I = t.icon; const neg = t.amount < 0;
                    return (
                      <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 14px", borderBottom: "1px solid " + C.line }}>
                        <div style={{ width: 32, height: 32, borderRadius: 10, background: C.surface, display: "grid", placeItems: "center" }}>
                          <I size={14} color={C.label} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: C.heading }}>{t.label}</div>
                          <div style={{ fontSize: 10.5, color: C.faint, marginTop: 1 }}>{t.date}</div>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 800, color: neg ? C.heading : C.mint, fontVariantNumeric: "tabular-nums" }}>
                          {neg ? "" : "+"}{fmt(t.amount)} ₺
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Hopti contribution dashboard */}
                {hoptiTransfers.length > 0 && (
                  <div style={{ marginTop: 14, background: "linear-gradient(135deg,#F5F3FF,#FAF5FF)", border: "1px solid rgba(91,33,182,.25)", borderRadius: 16, padding: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Sparkles size={15} color={C.purple} />
                      <span style={{ fontSize: 10.5, fontWeight: 800, color: C.purple, letterSpacing: 0.3, textTransform: "uppercase" }}>Hopti katkıları</span>
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: C.heading, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>+{fmt(hoptiTotal)} ₺</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{hoptiTransfers.length} sessiz katkı bu ay</div>
                    <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                      {hoptiTransfers.slice(0, 3).map((t) => (
                        <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,.7)", borderRadius: 8, padding: "6px 10px", fontSize: 11.5 }}>
                          <span style={{ color: C.label, fontWeight: 600 }}>{t.label}</span>
                          <span style={{ color: C.purple, fontWeight: 800 }}>+{fmt(t.amount)} ₺</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ------------------ WHAT-IF ------------------ */}
            {tab === "whatif" && (
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.heading, letterSpacing: -0.5 }}>Ne olur?</div>
                <div style={{ fontSize: 12.5, color: C.muted, marginTop: 2 }}>Hedeflerine ne zaman ulaşırsın — ve bir karar bütçeni nasıl etkiler?</div>

                {/* GOAL ROADMAP */}
                <div style={{ marginTop: 14, fontSize: 10.5, fontWeight: 800, color: C.muted, display: "flex", alignItems: "center", gap: 6, letterSpacing: 0.4, textTransform: "uppercase" }}>
                  <Target size={12} color={C.purple} /> Hedef yol haritası
                </div>

                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                  {Object.keys(G).map((name) => {
                    const act = road.name === name;
                    return (
                      <button key={name} onClick={() => { setRoadGoal(name); setExtra(0); }}
                        style={{
                          border: "1px solid " + (act ? C.purple : C.line),
                          background: act ? C.surfacePurple : "#fff", color: act ? C.purple : C.heading,
                          padding: "7px 12px", borderRadius: 999, fontSize: 11.5, fontWeight: 700, cursor: "pointer",
                        }}>{name}</button>
                    );
                  })}
                </div>

                <div style={{ marginTop: 12, background: C.gradSoft, borderRadius: 18, padding: 16, border: "1px solid " + C.line }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: C.heading }}>{road.name}</span>
                    <span style={{ fontSize: 12, color: C.purple, fontWeight: 800 }}>%{goalPct(road.name)}</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: C.muted, marginTop: 3 }}>
                    {fmt(road.g.saved)} / {fmt(road.g.target)} ₺ · kalan {fmt(road.remaining)} ₺
                  </div>

                  {road.done ? (
                    <div style={{ marginTop: 12, background: "rgba(255,255,255,.8)", borderRadius: 12, padding: 12, fontSize: 13, fontWeight: 700, color: C.mint, display: "flex", alignItems: "center", gap: 8 }}>
                      <Check size={16} /> Bu hedefe ulaştın 🎉
                    </div>
                  ) : (
                    <>
                      <div style={{ marginTop: 12, background: "rgba(255,255,255,.82)", borderRadius: 12, padding: "11px 13px" }}>
                        <div style={{ fontSize: 11, color: C.muted }}>Mevcut hızınla</div>
                        <div style={{ fontSize: 17, fontWeight: 800, color: C.heading, marginTop: 1 }}>
                          ~{road.months} ay · <span style={{ color: C.purple }}>{addMonths(road.months)}</span>
                        </div>
                        <div style={{ fontSize: 11, color: C.faint, marginTop: 2 }}>Aylık {fmt(road.perMonth)} ₺ katkı{extra > 0 ? ` (+${fmt(extra)} ₺ ek)` : ""}</div>
                      </div>

                      {/* Milestone timeline */}
                      <div style={{ display: "flex", alignItems: "flex-start", marginTop: 14, padding: "0 2px" }}>
                        {road.milestones.map((m, i) => (
                          <div key={m.p} style={{ flex: 1, position: "relative", textAlign: "center" }}>
                            {i < road.milestones.length - 1 && (
                              <div style={{ position: "absolute", top: 8, left: "50%", right: "-50%", height: 3, background: m.reached ? C.mint : "rgba(91,33,182,.18)" }} />
                            )}
                            <div style={{
                              width: 18, height: 18, borderRadius: 999, margin: "0 auto",
                              background: m.reached ? C.mint : "#fff",
                              border: "3px solid " + (m.reached ? C.mint : "rgba(91,33,182,.35)"),
                              position: "relative", zIndex: 1,
                            }} />
                            <div style={{ fontSize: 10.5, fontWeight: 800, color: C.heading, marginTop: 5 }}>%{m.p}</div>
                            <div style={{ fontSize: 9.5, color: C.faint }}>{m.reached ? "tamam" : m.eta}</div>
                          </div>
                        ))}
                      </div>

                      {/* Acceleration */}
                      <div style={{ marginTop: 14, fontSize: 10.5, fontWeight: 800, color: C.muted, letterSpacing: 0.4, textTransform: "uppercase" }}>Daha hızlı ulaş</div>
                      <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                        {[0, 5000, 10000].map((v) => {
                          const act = extra === v;
                          return (
                            <button key={v} onClick={() => setExtra(v)}
                              style={{
                                flex: 1, border: "1px solid " + (act ? C.purple : C.line),
                                background: act ? C.surfacePurple : "#fff", color: act ? C.purple : C.heading,
                                padding: "9px 6px", borderRadius: 11, fontSize: 12, fontWeight: 700, cursor: "pointer",
                              }}>
                              {v === 0 ? "Şu anki" : `+${fmt(v)} ₺`}
                            </button>
                          );
                        })}
                      </div>
                      {extra > 0 && road.g.monthly > 0 && (
                        <div style={{ marginTop: 9, fontSize: 11.5, color: C.mint, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                          <Zap size={13} /> {Math.max(0, Math.ceil(road.remaining / road.g.monthly) - road.months)} ay daha erken ulaşırsın.
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* WHAT-IF SANDBOX */}
                <div style={{ marginTop: 18, fontSize: 10.5, fontWeight: 800, color: C.muted, display: "flex", alignItems: "center", gap: 6, letterSpacing: 0.4, textTransform: "uppercase" }}>
                  <Sparkles size={12} color={C.purple} /> Bir karar dene
                </div>
                <div style={{ marginTop: 8, background: C.surface, border: "1px solid " + C.line, borderRadius: 16, padding: 14 }}>
                  <div style={{ fontSize: 11, color: C.purple, fontWeight: 800, letterSpacing: 0.3, textTransform: "uppercase" }}>Aylık esnek bütçen</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 4 }}>
                    <span style={{ fontSize: 26, fontWeight: 800, color: after < 0 ? C.danger : C.heading, letterSpacing: -1 }}>{fmt(after)} ₺</span>
                    {picked.length > 0 && <span style={{ fontSize: 12, color: C.muted, textDecoration: "line-through" }}>{fmt(S.flex)} ₺</span>}
                  </div>
                  <div style={{ height: 8, background: "#fff", borderRadius: 999, marginTop: 10, overflow: "hidden", border: "1px solid " + C.line }}>
                    <div style={{ height: "100%", width: `${ratio * 100}%`, background: after < 0 ? C.danger : C.grad, transition: "width 420ms ease" }} />
                  </div>
                  <div style={{ fontSize: 11.5, color: after < 0 ? C.danger : C.muted, marginTop: 9, lineHeight: 1.4 }}>
                    {picked.length === 0 ? "Aşağıdan bir senaryo seç." : after < 0
                      ? "Bu kombinasyon bütçeni zorlar — istersen hedeflerini biraz yavaşlatırız."
                      : `Bu seçimlerle ayda ${fmt(-impact)} ₺ ayırman gerekir.`}
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                  {CHIPS.map((c) => {
                    const I = c.icon; const sel = picked.includes(c.id);
                    return (
                      <button key={c.id} onClick={() => setPicked((p) => sel ? p.filter((x) => x !== c.id) : [...p, c.id])}
                        style={{
                          display: "flex", alignItems: "center", gap: 7,
                          border: "1px solid " + (sel ? C.purple : C.line),
                          background: sel ? C.surfacePurple : "#fff", color: sel ? C.purple : C.heading,
                          padding: "9px 13px", borderRadius: 999, cursor: "pointer", fontSize: 12.5, fontWeight: 700,
                        }}>
                        <I size={14} /> {c.label}
                        <span style={{ fontSize: 11, fontWeight: 700, color: sel ? C.purple : C.faint }}>{fmt(c.monthly)}₺</span>
                      </button>
                    );
                  })}
                </div>
                {picked.length > 0 && (
                  <button onClick={() => setPicked([])} style={{ marginTop: 12, border: "none", background: "transparent", color: C.purple, fontWeight: 700, fontSize: 12, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <RotateCcw size={13} /> Temizle
                  </button>
                )}
              </div>
            )}

            {/* ------------------ ASSISTANT (live AI) ------------------ */}
            {tab === "assistant" && (
              <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.heading, letterSpacing: -0.5 }}>Asistan</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                  {loud ? "Gürültülü ortam — yazarak sor." : "Hayatına ve hedeflerine göre yanıtlar. Flux seni tanır."}
                </div>

                {messages.length === 0 && (
                  <>
                    {/* BFF mood */}
                    <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                      {[["08", "08:00", Sun], ["23", "23:00", Moon]].map(([k, t, Ic]) => (
                        <button key={k} onClick={() => setBff(k)}
                          style={{
                            flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                            border: "1px solid " + (bff === k ? C.purple : C.line),
                            background: bff === k ? C.surfacePurple : "#fff", color: bff === k ? C.purple : C.muted,
                            padding: 9, borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 12.5,
                          }}>
                          <Ic size={14} /> {t}
                        </button>
                      ))}
                    </div>
                    <div style={{
                      marginTop: 10, borderRadius: 16, padding: 14,
                      color: bff === "08" ? C.heading : "#fff",
                      background: bff === "08" ? C.surface : C.gradDeep,
                      border: bff === "08" ? "1px solid " + C.line : "none",
                    }}>
                      <div style={{ fontSize: 13.5, fontWeight: 800 }}>{bff === "08" ? "Günaydın Ela 🚇" : "İyi geceler Ela 🌙"}</div>
                      <div style={{ fontSize: 12.5, opacity: bff === "08" ? 1 : 0.9, color: bff === "08" ? C.muted : "#fff", marginTop: 5, lineHeight: 1.45 }}>
                        {bff === "08" ? "Yoğun bir sabah. Bugün 2 otomatik ödemen hazır — gerisi akşama, şimdilik sessizdeyim." : "Bugün 3 harcama, 1 birikim. 'Tatil' hedefin bu hafta %4 büyüdü. Güzel gidiyorsun."}
                      </div>
                    </div>

                    {/* Suggested */}
                    <div style={{ marginTop: 16, fontSize: 10.5, fontWeight: 800, color: C.muted, letterSpacing: 0.4, textTransform: "uppercase" }}>Önerilen sorular</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                      {S.suggested.map((q) => (
                        <button key={q} onClick={() => sendMessage(q)}
                          style={{
                            textAlign: "left", border: "1px solid " + C.line, background: "#fff",
                            borderRadius: 12, padding: "11px 13px", cursor: "pointer",
                            display: "flex", alignItems: "center", gap: 9, fontSize: 12.5, color: C.heading, fontWeight: 600,
                          }}>
                          <Sparkles size={14} color={C.purple} /> {q}
                          <ArrowRight size={14} color={C.faint} style={{ marginLeft: "auto" }} />
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {/* Chat */}
                {messages.length > 0 && (
                  <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                    {messages.map((m, i) => (
                      <div key={i} style={{
                        alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "86%",
                        background: m.role === "user" ? C.grad : C.surface,
                        color: m.role === "user" ? "#fff" : C.heading,
                        borderRadius: 14, padding: "10px 13px", fontSize: 13, lineHeight: 1.45,
                        border: m.role === "user" ? "none" : "1px solid " + C.line,
                      }}>{m.content}</div>
                    ))}
                    {aiLoading && (
                      <div style={{ alignSelf: "flex-start", background: C.surface, borderRadius: 14, padding: "12px 14px", border: "1px solid " + C.line }}>
                        <span className="pdot" /><span className="pdot" style={{ animationDelay: "160ms" }} /><span className="pdot" style={{ animationDelay: "320ms" }} />
                      </div>
                    )}
                    <div ref={chatEnd} />
                  </div>
                )}

                {/* Input */}
                <div style={{ marginTop: "auto", paddingTop: 12, display: "flex", gap: 8 }}>
                  <input value={input} onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
                    placeholder="Flux'a sor…"
                    style={{ flex: 1, border: "1px solid " + C.line, borderRadius: 12, padding: "11px 13px", fontSize: 13, outline: "none", color: C.heading, background: "#fff" }} />
                  <button onClick={() => sendMessage()} disabled={aiLoading || !input.trim()}
                    style={{
                      border: "none", background: C.grad, color: "#fff", width: 44, borderRadius: 12,
                      cursor: "pointer", display: "grid", placeItems: "center",
                      opacity: aiLoading || !input.trim() ? 0.5 : 1,
                    }}>
                    <Send size={17} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BOTTOM NAV (hidden in car mode) */}
        {env !== "car" && (
          <div style={{ display: "flex", borderTop: "1px solid " + C.line, background: "#fff" }}>
            {[
              ["home", "Flux", Compass],
              ["account", "Hesabım", Landmark],
              ["whatif", "Ne Olur?", TrendingUp],
              ["assistant", "Asistan", Sparkles],
            ].map(([k, t, Ic]) => (
              <button key={k} onClick={() => setTab(k)}
                style={{
                  flex: 1, border: "none", background: "transparent",
                  padding: "10px 0 14px", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  color: tab === k ? C.purple : C.faint,
                }}>
                <Ic size={19} /><span style={{ fontSize: 10, fontWeight: 700 }}>{t}</span>
              </button>
            ))}
          </div>
        )}

        {/* "NEDEN BU?" MODAL */}
        {why && (
          <div onClick={() => setWhy(null)} style={{ position: "absolute", inset: 0, background: "rgba(14,17,22,.45)", display: "flex", alignItems: "flex-end", zIndex: 50 }}>
            <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", background: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, animation: "pslideup 280ms cubic-bezier(.2,.9,.3,1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 4 }}>
                <Info size={18} color={C.purple} /><span style={{ fontSize: 16, fontWeight: 800, color: C.heading }}>Neden bu?</span>
              </div>
              <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 14 }}>{why.title}</div>
              {[["Ne gördük", why.why.signals], ["Çıkarım", why.why.inference], ["Önerimiz", why.why.action], ["Sınır", why.why.rule]].map(([h, b]) => (
                <div key={h} style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 0.4, color: C.purple, textTransform: "uppercase" }}>{h}</div>
                  <div style={{ fontSize: 13, color: C.heading, lineHeight: 1.45, marginTop: 3 }}>{b}</div>
                </div>
              ))}
              <button onClick={() => setWhy(null)} style={{ marginTop: 6, width: "100%", border: "none", background: C.grad, color: "#fff", padding: 12, borderRadius: 12, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Anladım</button>
            </div>
          </div>
        )}

        {/* ACTION RESULT SHEET */}
        {result && (
          <div onClick={() => setResult(null)} style={{ position: "absolute", inset: 0, background: "rgba(14,17,22,.45)", display: "flex", alignItems: "flex-end", zIndex: 55 }}>
            <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", background: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, animation: "pslideup 280ms cubic-bezier(.2,.9,.3,1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: C.mintSoft, display: "grid", placeItems: "center" }}>
                  <Check size={18} color={C.mint} />
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.heading }}>{result.title}</div>
              </div>
              <div style={{ background: C.surface, borderRadius: 14, padding: 14, border: "1px solid " + C.line }}>
                {result.lines.map((l, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, padding: "5px 0", fontSize: 13, color: C.heading }}>
                    <div style={{ width: 6, height: 6, borderRadius: 999, background: C.mint }} /> {l}
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 12.5, color: C.muted, marginTop: 12, lineHeight: 1.4 }}>{result.note}</div>
              <div style={{ display: "flex", gap: 9, marginTop: 16 }}>
                <button onClick={() => undoCard(result.cardId, result.savesTo, result.boost)}
                  style={{ border: "1px solid " + C.line, background: "#fff", color: C.muted, padding: "12px 14px", borderRadius: 12, fontWeight: 700, fontSize: 13.5, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                  <RotateCcw size={15} /> Geri al
                </button>
                <button onClick={() => setResult(null)}
                  style={{ flex: 1, border: "none", background: C.grad, color: "#fff", padding: 12, borderRadius: 12, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Tamam</button>
              </div>
            </div>
          </div>
        )}

        {/* INVISIBLE SAVINGS TOAST */}
        {toast && (
          <div style={{
            position: "absolute", left: 14, right: 14, bottom: env === "car" ? 20 : 80, zIndex: 60,
            background: C.gradDeep, color: "#fff", borderRadius: 16, padding: 14,
            boxShadow: "0 16px 40px rgba(14,17,22,.45)",
            animation: "pslideup 320ms cubic-bezier(.2,.9,.3,1)",
            border: "1px solid rgba(255,255,255,.1)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Sparkles size={14} color="#A78BFA" />
              <span style={{ fontSize: 11, fontWeight: 800, color: "#A78BFA", letterSpacing: 0.3 }}>HOPTI · GÖRÜNMEZ BİRİKİM</span>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.45 }}>{toast.text}</div>
            {toast.scenario && (
              <div style={{ marginTop: 6, fontSize: 11, opacity: 0.7, lineHeight: 1.4 }}>
                <ShieldCheck size={11} style={{ verticalAlign: "-1px", marginRight: 4 }} />
                {toast.scenario.explain}
              </div>
            )}
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button onClick={undoLastHopti} style={{ border: "none", background: "rgba(255,255,255,.14)", color: "#fff", padding: "7px 14px", borderRadius: 9, fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                <RotateCcw size={12} /> Geri al
              </button>
              <button onClick={() => setToast(null)} style={{ border: "none", background: "#A78BFA", color: "#0E1116", padding: "7px 14px", borderRadius: 9, fontSize: 12, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                <Check size={12} /> Harika
              </button>
            </div>
          </div>
        )}

        <style>{`
          @keyframes pslideup { from { transform: translateY(24px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
          @keyframes pblink { 0%,80%,100% { opacity:.25; transform: translateY(0) } 40% { opacity:1; transform: translateY(-3px) } }
          .pdot { display:inline-block; width:7px; height:7px; border-radius:999px; background:#94A3B8; margin:0 2px; animation: pblink 1.2s infinite ease-in-out }
          @media (prefers-reduced-motion: reduce) { * { animation-duration: .001ms !important; transition-duration: .001ms !important } }
          ::-webkit-scrollbar { width: 0 }
        `}</style>
      </div>
    </div>
  );
}

/* ============================================================
   CAR MODE — voice-first, large touch
   ============================================================ */
function CarScreen({ S, G, goalPct, liveCards, acceptCard, setWhy, messages, aiLoading, sendMessage, chatEnd }) {
  const top = liveCards[0];
  const commands = S.suggested.slice(0, 3);
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px 18px", background: "linear-gradient(180deg,#0a1f5c 0%,#1e1a4d 100%)" }}>
      <div style={{ color: "#fff" }}>
        <div style={{ fontSize: 14, opacity: 0.7 }}>{S.greeting} 👋</div>
        <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1.5, marginTop: 2 }}>{fmt(S.balance)} ₺</div>
        <div style={{ fontSize: 12, opacity: 0.55 }}>{S.sub}</div>
      </div>

      {top && (
        <div style={{ marginTop: 18, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 22, padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, fontWeight: 800, letterSpacing: 0.5, color: "#A78BFA", textTransform: "uppercase" }}>
            <Bell size={13} /> Şimdi
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", lineHeight: 1.25, marginTop: 8 }}>{top.title}</div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,.7)", marginTop: 6, lineHeight: 1.4 }}>{top.value}</div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={() => acceptCard(top)}
              style={{ flex: 1, border: "none", background: "linear-gradient(135deg,#5B21B6,#7C3AED)", color: "#fff", padding: 18, borderRadius: 16, fontWeight: 800, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 8px 20px rgba(91,33,182,.4)" }}>
              <Check size={20} /> Onayla
            </button>
            <button onClick={() => setWhy({ title: top.title, why: top.why })}
              style={{ border: "1px solid rgba(255,255,255,.2)", background: "transparent", color: "#fff", padding: "18px 20px", borderRadius: 16, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
              Sonra
            </button>
          </div>
        </div>
      )}

      <div style={{ marginTop: 18, textAlign: "center" }}>
        <button onClick={() => sendMessage(commands[0])} disabled={aiLoading}
          style={{
            width: 92, height: 92, borderRadius: 999, border: "none", cursor: "pointer",
            background: "linear-gradient(135deg,#5B21B6,#7C3AED)",
            boxShadow: "0 0 0 10px rgba(91,33,182,.18), 0 0 0 22px rgba(91,33,182,.08)",
            display: "grid", placeItems: "center",
          }}>
          <Mic size={38} color="#fff" />
        </button>
        <div style={{ color: "rgba(255,255,255,.75)", fontSize: 13, fontWeight: 600, marginTop: 12 }}>
          {aiLoading ? "Flux düşünüyor…" : "Konuşmak için dokun"}
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        {commands.map((q) => (
          <button key={q} onClick={() => sendMessage(q)} disabled={aiLoading}
            style={{
              textAlign: "left", border: "1px solid rgba(255,255,255,.14)",
              background: "rgba(255,255,255,.05)", color: "#fff", borderRadius: 14,
              padding: "15px 16px", cursor: "pointer", display: "flex", alignItems: "center",
              gap: 10, fontSize: 14, fontWeight: 600,
            }}>
            <Mic size={15} color="#A78BFA" /> "{q}"
          </button>
        ))}
      </div>

      {messages.length > 0 && (
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          {messages.slice(-2).map((m, i) => (
            <div key={i} style={{
              background: m.role === "user" ? "rgba(91,33,182,.35)" : "rgba(255,255,255,.08)",
              color: "#fff", borderRadius: 14, padding: "13px 15px", fontSize: 14, lineHeight: 1.5,
            }}>
              {m.role === "assistant" && <Volume2 size={14} color="#A78BFA" style={{ marginRight: 6, verticalAlign: "-2px" }} />}{m.content}
            </div>
          ))}
          <div ref={chatEnd} />
        </div>
      )}
    </div>
  );
}
