"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Headphones,
  Home,
  Laptop,
  LayoutGrid,
  Menu,
  Monitor,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { defaultCategories, defaultSettings, formatMadPrice, normalizeWhatsAppNumber, StoreProduct } from "@/lib/demo-products";

export type Language = "ar" | "fr" | "en";

const copy = {
  ar: {
    search: "ابحث عن حاسوب، علامة تجارية أو مواصفات...",
    home: "الرئيسية", catalog: "المنتجات", offers: "العروض", categories: "الفئات",
    heroEyebrow: "تقنية مختارة بعناية",
    heroTitle: "اكتشف التكنولوجيا التي تناسبك",
    heroSubtitle: "اختيارات مدروسة، أداء موثوق، وتجربة تسوّق أسهل.",
    shopNow: "اكتشف المنتجات", contact: "تواصل معنا",
    trustOne: "أصلي ومضمون", trustTwo: "توصيل لجميع المدن", trustThree: "مساعدة من الخبراء",
    categoriesEyebrow: "اعثر على ما يناسبك", categoryTitle: "اكتشف مجموعتنا",
    featuredEyebrow: "اختياراتنا", featuredTitle: "حواسيب محمولة مميزة", viewAll: "عرض جميع المنتجات",
    laptopEyebrow: "أداء يرافقك", laptopTitle: "حواسيب محمولة",
    desktopEyebrow: "قوة على مكتبك", desktopTitle: "حواسيب مكتبية",
    latestEyebrow: "وصل حديثاً", latestTitle: "أحدث الإضافات",
    offersEyebrow: "وقت محدود", offersTitle: "عروض لا تُفوّت", offerCta: "استفد من العرض",
    whyEyebrow: "تجربة تستحق الثقة", whyTitle: "اختيارك الأذكى للتقنية",
    whyOneTitle: "منتجات مختارة", whyOneText: "مواصفات واضحة واختيارات تناسب احتياجاتك اليومية.",
    whyTwoTitle: "مساعدة من الخبراء", whyTwoText: "نساعدك في العثور على الجهاز المناسب قبل الشراء وبعده، مع متابعة طلبات الاستبدال والدعم.",
    whyThreeTitle: "توصيل في المغرب", whyThreeText: "توصيل متاح لمختلف المدن المغربية مع تأكيد التفاصيل مباشرة عبر واتساب.",
    demo: "منتج تجريبي", new: "جديد", popular: "الأكثر مبيعاً", promo: "عرض خاص",
    inStock: "متوفر", outOfStock: "غير متوفر", whatsapp: "اسأل عبر واتساب",
    from: "من", newsletterTitle: "ابقَ على اطلاع", newsletterText: "اكتشف أحدث المنتجات والعروض قبل الجميع.",
    emailPlaceholder: "بريدك الإلكتروني", subscribe: "اشترك", footerText: "تقنية تستحقها. خدمة يمكنك الاعتماد عليها.",
    quickLinks: "روابط سريعة", support: "المساعدة والدعم", contactUs: "تواصل معنا",
    rights: "جميع الحقوق محفوظة.", warranty: "منتجات أصلية بضمان", delivery: "توصيل سريع في المغرب",
    exchange: "استبدال ودعم عبر واتساب", offersOnly: "العروض الخاصة فقط",
    warrantyDetail: "منتجات أصلية مضمونة؛ تُوضَّح شروط الضمان الخاصة بكل جهاز عند الطلب.",
    deliveryDetail: "التوصيل متاح لمختلف المدن المغربية؛ يتم تأكيد المدة والتكلفة عبر واتساب.",
    exchangeDetail: "للاستفسار عن الاستبدال أو الدعم الفني، تواصل معنا مباشرة عبر واتساب.",
    availabilityLabel: "التوفر", resetFilters: "إعادة ضبط الفلاتر",
    results: "نتيجة", filters: "الفلاتر", sort: "الترتيب", all: "الكل", price: "الثمن",
    seeDetails: "اكتشف التفاصيل", searchResults: "نتائج البحث", catalogTitle: "اكتشف مجموعتنا",
    specs: "المواصفات التقنية", description: "عن هذا المنتج", brand: "العلامة التجارية",
    category: "الفئة", processor: "المعالج", ram: "الذاكرة", storage: "التخزين",
    graphics: "بطاقة الرسوميات", display: "الشاشة", stock: "المخزون", back: "العودة للمنتجات",
    secureShopping: "تسوّق بثقة", demoNotice: "هذا منتج توضيحي. الأسعار والمخزون المعروضين أمثلة فقط.",
    menu: "القائمة", navigation: "التنقل الرئيسي", language: "اللغة", lightMode: "الوضع الفاتح", darkMode: "الوضع الداكن",
    sortFeatured: "الأكثر تميزاً", sortLow: "الثمن: من الأقل", sortHigh: "الثمن: من الأعلى",
    sortNewest: "الأحدث", minPrice: "أقل ثمن", noResults: "لم نجد منتجات تطابق بحثك.",
    loginTitle: "منطقة الإدارة", loginText: "أدخل كلمة المرور للمتابعة.", password: "كلمة المرور",
    loginTooMany: "محاولات تسجيل دخول كثيرة. حاول مجدداً بعد 15 دقيقة.",
    loginInvalid: "أدخل كلمة مرور صالحة.", loginIncorrect: "كلمة المرور غير صحيحة.",
    loginUnavailable: "تعذر الاتصال بالخادم أو قاعدة البيانات. حاول مرة أخرى لاحقاً.",
    loginDbNotConfigured: "قاعدة البيانات غير مضبوطة على الخادم (DATABASE_URL).",
    loginSecretMissing: "مفتاح المصادقة (AUTH_SECRET) غير مضبوط أو أقل من 32 حرفاً.",
    loginAdminMissing: "حساب الإدارة غير مهيأ (قم بتشغيل db:seed أو ضبط ADMIN_INITIAL_PASSWORD).",
    loginSchemaMissing: "جداول قاعدة البيانات غير مهيأة (قم بتشغيل prisma migrate deploy).",
    loginFailed: "تعذر تسجيل الدخول. حاول مرة أخرى.",
    cancel: "إلغاء", enter: "دخول", imageAlt: "صورة المنتج", WhatsAppMessage: "السلام عليكم، أريد الاستفسار عن",
    catLaptops: "الحواسيب المحمولة", catDesktop: "الحواسيب المكتبية", catGaming: "حواسيب الألعاب",
    catMonitors: "الشاشات", catAccessories: "الإكسسوارات",
    storeTagline: "تقنية · المغرب", madeFor: "صُمم للجيل القادم",
    exclusive: "حصري", assembled: "مجمّع", badgePopular: "الأكثر طلباً", badgeBest: "الأكثر مبيعاً",
  },
  fr: {
    search: "Rechercher un ordinateur, une marque ou une configuration...",
    home: "Accueil", catalog: "Produits", offers: "Promotions", categories: "Catégories",
    heroEyebrow: "La technologie, soigneusement sélectionnée",
    heroTitle: "Découvrez la technologie qui vous correspond",
    heroSubtitle: "Des choix réfléchis, des performances fiables et une expérience d’achat plus simple.",
    shopNow: "Découvrir les produits", contact: "Nous contacter",
    trustOne: "Original & garanti", trustTwo: "Livraison nationale", trustThree: "Conseils d’experts",
    categoriesEyebrow: "Trouvez votre bonheur", categoryTitle: "Explorez notre sélection",
    featuredEyebrow: "Notre sélection", featuredTitle: "Ordinateurs portables à la une", viewAll: "Voir tous les produits",
    laptopEyebrow: "La puissance au quotidien", laptopTitle: "Ordinateurs portables",
    desktopEyebrow: "La puissance sur votre bureau", desktopTitle: "Ordinateurs de bureau",
    latestEyebrow: "Tout juste arrivés", latestTitle: "Nouveautés",
    offersEyebrow: "Offre limitée", offersTitle: "Offres à ne pas manquer", offerCta: "Profiter de l’offre",
    whyEyebrow: "Un service de confiance", whyTitle: "La technologie en toute confiance",
    whyOneTitle: "Une sélection exigeante", whyOneText: "Des caractéristiques claires et des produits adaptés à vos besoins.",
    whyTwoTitle: "Des conseils d’experts", whyTwoText: "Nous vous accompagnons avant et après l’achat, y compris pour toute demande d’échange ou d’assistance.",
    whyThreeTitle: "Livraison au Maroc", whyThreeText: "Livraison disponible partout au Maroc, avec confirmation des détails via WhatsApp.",
    demo: "Produit démo", new: "Nouveau", popular: "Populaire", promo: "Promo",
    inStock: "En stock", outOfStock: "Indisponible", whatsapp: "Demander sur WhatsApp",
    from: "À partir de", newsletterTitle: "Restez informé", newsletterText: "Les dernières nouveautés et offres, avant tout le monde.",
    emailPlaceholder: "Votre e-mail", subscribe: "S’inscrire", footerText: "La technologie que vous méritez. Un service fiable.",
    quickLinks: "Liens rapides", support: "Aide & assistance", contactUs: "Contactez-nous",
    rights: "Tous droits réservés.", warranty: "Produits garantis", delivery: "Livraison rapide au Maroc",
    exchange: "Échange et support via WhatsApp", offersOnly: "Promotions uniquement",
    warrantyDetail: "Produits authentiques avec garantie ; les conditions exactes sont précisées lors de la commande.",
    deliveryDetail: "Livraison disponible dans les villes du Maroc ; délai et frais confirmés sur WhatsApp.",
    exchangeDetail: "Pour toute question d’échange ou d’assistance technique, contactez-nous directement sur WhatsApp.",
    availabilityLabel: "Disponibilité", resetFilters: "Réinitialiser les filtres",
    results: "résultat(s)", filters: "Filtres", sort: "Trier", all: "Tout", price: "Prix",
    seeDetails: "Découvrir", searchResults: "Résultats de recherche", catalogTitle: "Explorez notre sélection",
    specs: "Caractéristiques techniques", description: "À propos de ce produit", brand: "Marque",
    category: "Catégorie", processor: "Processeur", ram: "Mémoire vive", storage: "Stockage",
    graphics: "Carte graphique", display: "Écran", stock: "Stock", back: "Retour aux produits",
    secureShopping: "Achetez en confiance", demoNotice: "Produit de démonstration. Prix et stock affichés à titre indicatif.",
    menu: "Menu", navigation: "Navigation principale", language: "Langue", lightMode: "Mode clair", darkMode: "Mode sombre",
    sortFeatured: "À la une", sortLow: "Prix : croissant", sortHigh: "Prix : décroissant",
    sortNewest: "Nouveautés", minPrice: "Prix max.", noResults: "Aucun produit ne correspond à votre recherche.",
    loginTitle: "Espace administration", loginText: "Saisissez le mot de passe pour continuer.", password: "Mot de passe",
    loginTooMany: "Trop de tentatives. Réessayez dans 15 minutes.",
    loginInvalid: "Saisissez un mot de passe valide.", loginIncorrect: "Mot de passe incorrect.",
    loginUnavailable: "Serveur ou base de données indisponible. Veuillez réessayer.",
    loginDbNotConfigured: "La base de données n'est pas configurée sur le serveur (DATABASE_URL).",
    loginSecretMissing: "La clé AUTH_SECRET est manquante ou inférieure à 32 caractères.",
    loginAdminMissing: "Le compte admin n'est pas initialisé (exécutez db:seed ou définissez ADMIN_INITIAL_PASSWORD).",
    loginSchemaMissing: "Le schéma de la base de données n'est pas initialisé (exécutez prisma migrate deploy).",
    loginFailed: "Connexion impossible. Veuillez réessayer.",
    cancel: "Annuler", enter: "Connexion", imageAlt: "Photo du produit", WhatsAppMessage: "Bonjour, je souhaite en savoir plus sur",
    catLaptops: "Ordinateurs portables", catDesktop: "Ordinateurs de bureau", catGaming: "PC gaming",
    catMonitors: "Écrans", catAccessories: "Accessoires",
    storeTagline: "TECHNOLOGIE · MAROC", madeFor: "PENSÉ POUR LA NOUVELLE GÉNÉRATION",
    exclusive: "EXCLUSIF", assembled: "ASSEMBLÉ", badgePopular: "POPULAIRE", badgeBest: "MEILLEURE VENTE",
  },
  en: {
    search: "Search computers, brands or specifications...",
    home: "Home", catalog: "Products", offers: "Offers", categories: "Categories",
    heroEyebrow: "Technology, thoughtfully selected",
    heroTitle: "Discover technology that fits your needs",
    heroSubtitle: "Considered choices, dependable performance, and a simpler way to shop.",
    shopNow: "Explore products", contact: "Get in touch",
    trustOne: "Genuine & guaranteed", trustTwo: "Nationwide delivery", trustThree: "Expert advice",
    categoriesEyebrow: "Find your perfect fit", categoryTitle: "Explore our collection",
    featuredEyebrow: "Handpicked for you", featuredTitle: "Featured laptops", viewAll: "View all products",
    laptopEyebrow: "Power for every day", laptopTitle: "Laptops",
    desktopEyebrow: "Power for your workspace", desktopTitle: "Desktop computers",
    latestEyebrow: "Just arrived", latestTitle: "Latest additions",
    offersEyebrow: "Limited time", offersTitle: "Offers worth a look", offerCta: "Explore offer",
    whyEyebrow: "A service you can trust", whyTitle: "A smarter way to choose technology",
    whyOneTitle: "Carefully selected", whyOneText: "Clear specifications and products chosen for everyday needs.",
    whyTwoTitle: "Expert guidance", whyTwoText: "We help you choose the right device before and after purchase, including exchange and support inquiries.",
    whyThreeTitle: "Delivery across Morocco", whyThreeText: "Delivery available across Morocco with details confirmed directly on WhatsApp.",
    demo: "Demo product", new: "New", popular: "Popular", promo: "Special offer",
    inStock: "In stock", outOfStock: "Out of stock", whatsapp: "Ask on WhatsApp",
    from: "From", newsletterTitle: "Stay in the loop", newsletterText: "The latest products and offers, before everyone else.",
    emailPlaceholder: "Your email address", subscribe: "Subscribe", footerText: "The technology you deserve. Service you can trust.",
    quickLinks: "Quick links", support: "Help & support", contactUs: "Contact us",
    rights: "All rights reserved.", warranty: "Genuine products, guaranteed", delivery: "Fast delivery across Morocco",
    exchange: "Exchange & support via WhatsApp", offersOnly: "Special offers only",
    warrantyDetail: "Genuine products with warranty; specific coverage details are confirmed per item before purchase.",
    deliveryDetail: "Delivery available across Morocco; timing and fees are confirmed directly on WhatsApp.",
    exchangeDetail: "For exchange terms or technical assistance, reach our team directly on WhatsApp.",
    availabilityLabel: "Availability", resetFilters: "Reset filters",
    results: "results", filters: "Filters", sort: "Sort", all: "All", price: "Price",
    seeDetails: "Explore details", searchResults: "Search results", catalogTitle: "Explore our collection",
    specs: "Technical specifications", description: "About this product", brand: "Brand",
    category: "Category", processor: "Processor", ram: "Memory", storage: "Storage",
    graphics: "Graphics", display: "Display", stock: "Stock", back: "Back to products",
    secureShopping: "Shop with confidence", demoNotice: "Demo listing. Displayed prices and stock are examples only.",
    menu: "Menu", navigation: "Main navigation", language: "Language", lightMode: "Light mode", darkMode: "Dark mode",
    sortFeatured: "Featured", sortLow: "Price: low to high", sortHigh: "Price: high to low",
    sortNewest: "Newest", minPrice: "Max price", noResults: "No products match your search.",
    loginTitle: "Admin area", loginText: "Enter the password to continue.", password: "Password",
    loginTooMany: "Too many login attempts. Try again in 15 minutes.",
    loginInvalid: "Enter a valid password.", loginIncorrect: "Incorrect password.",
    loginUnavailable: "Server or database is unavailable. Please try again.",
    loginDbNotConfigured: "Database is not configured on the server (DATABASE_URL).",
    loginSecretMissing: "AUTH_SECRET is missing or shorter than 32 characters.",
    loginAdminMissing: "Admin account is not initialized (run db:seed or set ADMIN_INITIAL_PASSWORD).",
    loginSchemaMissing: "Database schema is not initialized (run prisma migrate deploy).",
    loginFailed: "Could not sign in. Please try again.",
    cancel: "Cancel", enter: "Sign in", imageAlt: "Product image", WhatsAppMessage: "Hello, I’d like to ask about",
    catLaptops: "Laptops", catDesktop: "Desktop computers", catGaming: "Gaming computers",
    catMonitors: "Monitors", catAccessories: "Accessories",
    storeTagline: "TECHNOLOGY · MOROCCO", madeFor: "MADE FOR THE NEXT GENERATION",
    exclusive: "EXCLUSIVE", assembled: "ASSEMBLED", badgePopular: "POPULAR", badgeBest: "BEST-SELLER",
  },
} as const;

export function translate(language: Language, key: keyof typeof copy.en) {
  return copy[language][key] || copy.en[key];
}

export function readLanguage(): Language {
  if (typeof window === "undefined") return "ar";
  const stored = localStorage.getItem("pcstore-language");
  return stored === "fr" || stored === "en" ? stored : "ar";
}

const categoryMeta: Record<string, { icon: typeof Laptop; key: keyof typeof copy.en; description: Record<Language, string> }> = {
  Laptops: {
    icon: Laptop,
    key: "catLaptops",
    description: {
      ar: "أداء قوي في تصميم محمول للعمل والدراسة",
      fr: "La puissance en format nomade pour travailler et étudier",
      en: "Portable performance for work, study, and daily tasks",
    },
  },
  "Desktop computers": {
    icon: Monitor,
    key: "catDesktop",
    description: {
      ar: "حواسيب مكتبية موثوقة ومحطات عمل متكاملة",
      fr: "Ordinateurs de bureau fiables et stations de travail",
      en: "Dependable desktop systems and office workstations",
    },
  },
  "Gaming computers": {
    icon: Zap,
    key: "catGaming",
    description: {
      ar: "قوة ألعاب من الجيل الجديد ورسوميات عالية الأداء",
      fr: "PC gaming nouvelle génération et graphismes performants",
      en: "Next-generation gaming rigs and high-performance graphics",
    },
  },
  Monitors: {
    icon: Monitor,
    key: "catMonitors",
    description: {
      ar: "شاشات بدقة عالية وألوان واضحة للعمل والألعاب",
      fr: "Écrans haute précision pour le travail et le gaming",
      en: "Sharp displays with vivid color for work and gaming",
    },
  },
  "Computer accessories": {
    icon: Headphones,
    key: "catAccessories",
    description: {
      ar: "لوحات مفاتيح، فأرات، وسماعات تعزز تجربتك",
      fr: "Claviers, souris et casques pour compléter votre setup",
      en: "Keyboards, mice, and headsets to complete your setup",
    },
  },
};
const money = formatMadPrice;
export const categoryLabel = (category: string, language: Language) => {
  const meta = categoryMeta[category];
  return meta ? translate(language, meta.key) : category;
};
function formatSpecSummary(product: StoreProduct) {
  return [product.processor, product.ram, product.storage]
    .map((value) => value.trim())
    .filter((value) => value && value !== "—");
}
function localizedDescription(product: StoreProduct, language: Language) {
  const rawDescription = product.description.trim();
  if (language === "en") return rawDescription;
  if (language === "ar" && /[\u0600-\u06FF]/.test(rawDescription)) {
    return rawDescription;
  }
  const category = language === "ar"
    ? ({ Laptops: "حاسوب محمول", "Desktop computers": "حاسوب مكتبي", "Gaming computers": "حاسوب ألعاب", Monitors: "شاشة", "Computer accessories": "إكسسوار حاسوبي" }[product.category] || "منتج تقني")
    : ({ Laptops: "ordinateur portable", "Desktop computers": "ordinateur de bureau", "Gaming computers": "ordinateur gaming", Monitors: "écran", "Computer accessories": "accessoire informatique" }[product.category] || "produit technologique");
  const specs = formatSpecSummary(product).join(" · ");
  const specSuffix = specs ? (language === "ar" ? ` ${specs}.` : ` : ${specs}.`) : ".";
  return language === "ar"
    ? `${product.name} من ${product.brand}، ${category} يجمع بين الأداء الموثوق والمواصفات العملية.${specSuffix}`
    : `${product.name} de ${product.brand}, ${category}, associe performances fiables et configuration équilibrée${specSuffix}`;
}

function ProductCard({ product, language, whatsapp }: { product: StoreProduct; language: Language; whatsapp: string }) {
  const t = (key: keyof typeof copy.en) => translate(language, key);
  const title = `${t("WhatsAppMessage")} ${product.name} — ${money(product.price)}`;
  const waNumber = normalizeWhatsAppNumber(whatsapp);
  const specParts = formatSpecSummary(product);
  const badge = product.badge?.toLowerCase() || "";
  const badgeLabel = badge.includes("promo") ? t("promo") : badge.includes("new") ? t("new") : badge.includes("popular") ? t("badgePopular") : badge.includes("best") ? t("badgeBest") : badge.includes("exclusive") ? t("exclusive") : badge.includes("assembled") ? t("assembled") : product.badge;
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-visual" aria-label={`${t("seeDetails")}: ${product.name}`}>
        <Image src={product.image} alt={product.name} width={900} height={620} sizes="(max-width: 760px) 50vw, (max-width: 1080px) 50vw, 25vw" loading="lazy" unoptimized />
        {product.demo && <span className="demo-tag"><span />{t("demo")}</span>}
        {badgeLabel && <span className="product-badge">{badgeLabel}</span>}
        <span className="card-arrow"><ArrowUpLeft size={17} /></span>
      </Link>
      <div className="product-info">
        <div className="product-topline"><span>{product.brand}</span><span className={product.available && product.stock > 0 ? "availability" : "availability unavailable"}>{product.available && product.stock > 0 ? t("inStock") : t("outOfStock")}</span></div>
        <Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link>
        <div className="product-spec">{specParts.length ? specParts.map((part, index) => <span key={`${part}-${index}`}>{index > 0 ? <> <span>·</span> </> : null}{part}</span>) : (product.display && product.display !== "—" ? product.display : product.brand)}</div>
        <div className="product-bottom">
          <div className="price-group"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
          <a className="mini-whatsapp" href={`https://wa.me/${waNumber}?text=${encodeURIComponent(title)}`} target="_blank" rel="noreferrer" aria-label={t("whatsapp")}><ShoppingBag size={17} /></a>
        </div>
      </div>
    </article>
  );
}

export function StoreHeader({ language, setLanguage, storeName, whatsapp, logo = "" }: { language: Language; setLanguage: (language: Language) => void; storeName: string; whatsapp: string; logo?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [adminOpen, setAdminOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = (key: keyof typeof copy.en) => translate(language, key);
  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);
  const navItems = [
    { href: "/", label: t("home"), icon: Home, active: pathname === "/" && !activeHash },
    { href: "/products", label: t("catalog"), icon: ShoppingBag, active: pathname === "/products" || pathname.startsWith("/products/") },
    { href: "/#categories", label: t("categories"), icon: LayoutGrid, active: pathname === "/" && activeHash === "#categories" },
    { href: "/#offers", label: t("offers"), icon: Tag, active: pathname === "/" && activeHash === "#offers" },
  ];
  function clickLogo() {
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (clickCount.current >= 5) {
      clickCount.current = 0;
      setPassword("");
      setAuthError("");
      setAdminOpen(true);
    } else {
      clickTimer.current = setTimeout(() => { clickCount.current = 0; }, 1800);
    }
  }
  async function login(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setAuthError("");
    try {
      const response = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const result: { error?: string } | null = await response.json().catch(() => null);
      if (!response.ok) {
        const message = result?.error || "";
        if (response.status >= 500) {
          const serverErrorKey: keyof typeof copy.en =
            message === "Database is not configured on the server." ? "loginDbNotConfigured"
              : message === "Server authentication secret is not configured." ? "loginSecretMissing"
                : message === "Admin account is not initialized." ? "loginAdminMissing"
                  : message === "Database schema is not initialized." ? "loginSchemaMissing"
                    : "loginUnavailable";
          setAuthError(t(serverErrorKey));
          return;
        }
        const errorKey: keyof typeof copy.en =
          message === "Too many login attempts. Try again in 15 minutes." ? "loginTooMany"
            : message === "Enter a valid password." ? "loginInvalid"
              : message === "Incorrect password." ? "loginIncorrect"
                : "loginFailed";
        setAuthError(t(errorKey));
        return;
      }
      setAdminOpen(false);
      router.push("/admin");
    } catch {
      setAuthError(t("loginUnavailable"));
    } finally {
      setBusy(false);
    }
  }
  function submitSearch(event: FormEvent) {
    event.preventDefault();
    router.push(`/products${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }
  const changeLanguage = (value: string) => {
    const next = value as Language;
    setLanguage(next);
    localStorage.setItem("pcstore-language", next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };
  return (
    <>
      <header className="site-header">
        <div className="header-main">
          <button className="brand-button" onClick={clickLogo} aria-label={storeName}>
            <Image className="brand-image" src={logo || defaultSettings.logo} alt="" width={52} height={52} unoptimized />
            <span className="brand-word">{storeName}<small>{t("storeTagline")}</small></span>
          </button>
          <form className="search-bar" onSubmit={submitSearch}>
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("search")} aria-label={t("search")} />
            <button type="submit" className="search-enter" aria-label={t("search")}><ArrowLeft size={16} /></button>
          </form>
          <div className="header-actions">
            <div className="language-switcher" role="group" aria-label={t("language")} dir="ltr">
              {(["en", "fr", "ar"] as const).map((code) => {
                const active = language === code;
                return (
                  <button
                    key={code}
                    type="button"
                    className={`language-pill-btn${active ? " active" : ""}`}
                    onClick={() => changeLanguage(code)}
                    aria-pressed={active}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>
            <ThemeButton language={language} />
            <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={t("menu")}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label={t("navigation")}>
          {navItems.map(({ href, label, icon: Icon, active }) => (
            <Link
              key={href}
              href={href}
              className={active ? "active" : undefined}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                setMenuOpen(false);
                setActiveHash(href.includes("#") ? href.slice(href.indexOf("#")) : "");
              }}
            >
              <Icon size={15} className="nav-icon" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
          <a href={`https://wa.me/${normalizeWhatsAppNumber(whatsapp)}`} target="_blank" rel="noreferrer" onClick={() => { setMenuOpen(false); setActiveHash(""); }}>
            <Headphones size={15} className="nav-icon" aria-hidden="true" />
            <span>{t("contactUs")}</span>
          </a>
        </nav>
      </header>
      {adminOpen && <div className="modal-backdrop" onClick={() => setAdminOpen(false)}><section className="login-dialog" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setAdminOpen(false)} aria-label={t("cancel")}><X size={18} /></button><span className="admin-lock-icon"><ShieldCheck /></span><span className="section-eyebrow">PC STORE · ADMIN</span><h2>{t("loginTitle")}</h2><p>{t("loginText")}</p><form onSubmit={login}><label htmlFor="admin-password">{t("password")}</label><input autoFocus id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button disabled={busy} className="button button-primary button-full">{busy ? "…" : t("enter")} <ArrowRight size={16} /></button>{authError && <p className="form-error" role="alert">{authError}</p>}</form></section></div>}
    </>
  );
}

function ThemeButton({ language }: { language: Language }) {
  const [light, setLight] = useState(false);
  useEffect(() => {
    queueMicrotask(() => {
      const saved = localStorage.getItem("pcstore-theme") === "light";
      setLight(saved);
      document.documentElement.dataset.theme = saved ? "light" : "dark";
    });
  }, []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    localStorage.setItem("pcstore-theme", next ? "light" : "dark");
  };
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={translate(language, light ? "darkMode" : "lightMode")}
      aria-pressed={!light}
    >
      {light ? (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <defs>
            <linearGradient id="pcstore-moon-grad" x1="20%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path
            d="M19.2 14.5A7.6 7.6 0 0 1 9.5 4.8a7.8 7.8 0 1 0 9.7 9.7Z"
            fill="url(#pcstore-moon-grad)"
            stroke="#D97706"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
          <defs>
            <linearGradient id="pcstore-sun-grad" x1="20%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.2l1.6 2.1 2.5-.6.4 2.6 2.5.7-.9 2.4 1.9 1.8-1.9 1.8.9 2.4-2.5.7-.4 2.6-2.5-.6L12 21.8l-1.6-2.1-2.5.6-.4-2.6-2.5-.7.9-2.4L4 12.8 5.9 11 5 8.6l2.5-.7.4-2.6 2.5.6L12 2.2Z"
            fill="#EA9A2E"
            opacity="0.92"
          />
          <circle cx="12" cy="12" r="5.6" fill="url(#pcstore-sun-grad)" />
        </svg>
      )}
    </button>
  );
}

function ProductGrid({ products, language, title, subtitle, whatsapp, action = true }: { products: StoreProduct[]; language: Language; title: string; subtitle: string; whatsapp: string; action?: boolean }) {
  const t = (key: keyof typeof copy.en) => translate(language, key);
  return <section className="content-section product-section"><div className="section-heading"><div><span className="section-eyebrow">{subtitle}</span><h2>{title}</h2></div>{action && <Link className="text-link" href="/products">{t("viewAll")} <ChevronLeft size={16} /></Link>}</div><div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} language={language} whatsapp={whatsapp} />)}</div></section>;
}

export function Storefront({
  initialProducts,
  initialCategories = defaultCategories,
  initialSettings = defaultSettings,
}: {
  initialProducts: StoreProduct[];
  initialCategories?: string[];
  initialSettings?: typeof defaultSettings;
}) {
  const [language, setLanguage] = useState<Language>("ar");
  const [products, setProducts] = useState(initialProducts);
  const [categories, setCategories] = useState(initialCategories);
  const [settings, setSettings] = useState(initialSettings);
  const t = (key: keyof typeof copy.en) => translate(language, key);
  const dir = language === "ar" ? "rtl" : "ltr";
  useEffect(() => {
    queueMicrotask(() => {
      const lang = readLanguage();
      setLanguage(lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    });
    Promise.all([
      fetch("/api/products", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/settings", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/categories", { cache: "no-store" }).then((r) => r.json()),
    ])
      .then(([productData, settingData, categoryData]) => {
        if (Array.isArray(productData.products) && productData.products.length) setProducts(productData.products);
        setSettings({ ...defaultSettings, ...settingData });
        if (Array.isArray(categoryData.categories) && categoryData.categories.length) setCategories(categoryData.categories);
      })
      .catch((error) => console.error("Could not refresh store data.", error));
  }, []);
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", settings.accentColor);
    document.documentElement.style.setProperty("--accent-bright", settings.accentColor);
    if (settings.favicon) {
      let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!icon) {
        icon = document.createElement("link");
        icon.rel = "icon";
        document.head.appendChild(icon);
      }
      icon.href = settings.favicon;
    }
  }, [settings.accentColor, settings.favicon]);
  const featuredLaptops = useMemo(
    () => products.filter((product) => product.category === "Laptops" && product.featured).slice(0, 4),
    [products],
  );
  const desktops = useMemo(
    () => products.filter((product) =>
      product.category === "Desktop computers" ||
      (product.category === "Gaming computers" && product.display.toLowerCase().includes("tower")),
    ).slice(0, 4),
    [products],
  );
  const latest = useMemo(() => products.filter((product) => product.badge?.toLowerCase() === "new").concat(products.filter((product) => product.badge?.toLowerCase() !== "new")).slice(0, 4), [products]);
  const offers = useMemo(() => products.filter((product) => product.oldPrice && product.oldPrice > product.price).slice(0, 4), [products]);
  const categoryCounts = categories.map((category) => products.filter((product) => product.category === category).length);
  const waNumber = normalizeWhatsAppNumber(settings.whatsapp);
  return (
    <div dir={dir} className="storefront">
      <StoreHeader language={language} setLanguage={setLanguage} storeName={settings.storeName} whatsapp={waNumber} logo={settings.logo} />
      <main>
        <section className="hero">
          <div
            className="hero-bg"
            aria-hidden="true"
            style={{ backgroundImage: `url("${settings.heroBackground || defaultSettings.heroBackground}")` }}
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="hero-eyebrow"><span className="eyebrow-line" />{t("heroEyebrow")}</span>
            <h1>{language === "ar" ? settings.heroTitle : t("heroTitle")}</h1>
            <p>{language === "ar" ? settings.heroSubtitle : t("heroSubtitle")}</p>
            <div className="hero-actions"><Link className="button button-primary" href="/products">{t("shopNow")} <ArrowLeft size={17} /></Link><a className="button button-outline" href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer">{t("contact")} <ArrowUpLeft size={16} /></a></div>
            <div className="hero-metrics"><span><strong>{products.length}+</strong><small>{language === "ar" ? "منتج مختار" : language === "fr" ? "produits choisis" : "curated products"}</small></span><i /><span><strong>{String(categories.length).padStart(2, "0")}</strong><small>{language === "ar" ? "فئات تقنية" : language === "fr" ? "catégories" : "tech categories"}</small></span></div>
          </div>
          <div className="hero-side-note"><Sparkles size={15} />{language === "ar" ? "تقنية متميزة، ببساطة" : language === "fr" ? "LA TECHNOLOGIE PREMIUM, EN TOUTE SIMPLICITÉ" : "PREMIUM TECH, MADE SIMPLE"}</div>
          <div className="hero-pagination"><span className="page-active" /><span /><span /></div>
        </section>
        <section className="trust-strip"><div><ShieldCheck /><span>{t("trustOne")}</span></div><div><Truck /><span>{t("trustTwo")}</span></div><div><Headphones /><span>{t("trustThree")}</span></div><div><BadgeCheck /><span>{t("warranty")}</span></div></section>
        <section id="categories" className="content-section categories-section"><div className="section-heading"><div><span className="section-eyebrow">{t("categoriesEyebrow")}</span><h2>{t("categoryTitle")}</h2></div><span className="section-index">01 <i /> {String(categories.length).padStart(2, "0")}</span></div><div className="category-grid">{categories.map((name, index) => { const meta = categoryMeta[name]; const Icon = meta?.icon || Cpu; const description = meta?.description[language] || (language === "ar" ? "اكتشف منتجات هذه الفئة" : language === "fr" ? "Découvrez cette catégorie" : "Explore this category"); return <Link className={`category-card category-card-${index + 1}`} key={name} href={`/products?category=${encodeURIComponent(name)}`}><div className="category-icon"><Icon size={21} /></div><div className="category-copy"><h3>{categoryLabel(name, language)}</h3><p>{description}</p><span>{String(categoryCounts[index]).padStart(2, "0")} {language === "ar" ? "منتج" : language === "fr" ? "produits" : "items"}</span></div><ArrowUpLeft className="category-arrow" size={17} /></Link>; })}</div></section>
        <ProductGrid language={language} products={featuredLaptops.length ? featuredLaptops : products.filter((product) => product.category === "Laptops").slice(0, 4)} subtitle={t("featuredEyebrow")} title={t("featuredTitle")} whatsapp={waNumber} />
        <ProductGrid language={language} products={desktops} subtitle={t("desktopEyebrow")} title={t("desktopTitle")} whatsapp={waNumber} action={false} />
        <ProductGrid language={language} products={latest} subtitle={t("latestEyebrow")} title={t("latestTitle")} whatsapp={waNumber} />
        <section id="offers" className="offer-banner content-section"><div className="offer-orb" /><div className="offer-copy"><span className="section-eyebrow">{t("offersEyebrow")}</span><h2>{t("offersTitle")}</h2><p>{language === "ar" ? "ترقية ذكية، وعرض يستحق الفرصة." : language === "fr" ? "Un choix malin, une offre à saisir." : "A smart upgrade, at a price worth a look."}</p><Link className="button button-primary" href="/products?offers=true">{t("offerCta")} <ArrowLeft size={16} /></Link></div><div className="offer-product-stack">{offers.slice(0, 3).map((item, index) => <Link href={`/products/${item.slug}`} className={`offer-product offer-product-${index + 1}`} key={item.id}><Image src={item.image} alt={item.name} width={400} height={240} sizes="(max-width:760px) 30vw, 16vw" loading="lazy" unoptimized /><span>{item.name}</span><strong>{money(item.price)}</strong></Link>)}</div><div className="offer-watermark">{t("offers")}</div></section>
        <section className="why-section content-section">
          <div className="section-heading"><div><span className="section-eyebrow">{t("whyEyebrow")}</span><h2>{t("whyTitle")}</h2></div></div>
          <div className="why-grid">
            <article><span><BadgeCheck size={21} /></span><h3>{t("whyOneTitle")}</h3><p>{t("whyOneText")}</p></article>
            <article><span><Headphones size={21} /></span><h3>{t("whyTwoTitle")}</h3><p>{t("whyTwoText")}</p></article>
            <article><span><Truck size={21} /></span><h3>{t("whyThreeTitle")}</h3><p>{t("whyThreeText")}</p></article>
          </div>
        </section>
      </main>
      <Footer language={language} storeName={settings.storeName} whatsapp={waNumber} logo={settings.logo} />
    </div>
  );
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.24-8.23 8.24Z" />
    <path d="M16.56 14.37c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
  </svg>;
}

export function Footer({ language, storeName, whatsapp, logo = "" }: { language: Language; storeName: string; whatsapp: string; logo?: string }) {
  const t = (key: keyof typeof copy.en) => translate(language, key);
  const whatsappLabel = language === "ar" ? "واتساب" : "WhatsApp";
  const waNumber = normalizeWhatsAppNumber(whatsapp);
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <div className="footer-logo"><Image className="brand-image" src={logo || defaultSettings.logo} alt="" width={42} height={42} unoptimized /><strong>{storeName}</strong></div>
        <p>{t("footerText")}</p>
        <a className="footer-whatsapp" href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer"><Headphones size={16} /> {t("contactUs")} <ArrowUpLeft size={15} /></a>
      </div>
      <div className="footer-links"><h4>{t("quickLinks")}</h4><Link href="/">{t("home")}</Link><Link href="/products">{t("catalog")}</Link><Link href="/#categories">{t("categories")}</Link><Link href="/#offers">{t("offers")}</Link></div>
      <div className="footer-links"><h4>{t("support")}</h4><a href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer">{t("contactUs")}</a><span>{t("warranty")}</span><span>{t("delivery")}</span><span>{t("exchange")}</span></div>
      <div className="footer-note"><span className="footer-note-icon"><ShieldCheck /></span><strong>{t("secureShopping")}</strong><p>{t("deliveryDetail")}</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {storeName}. {t("rights")}</span><span className="footer-made">{t("madeFor")} <Sparkles size={13} /></span></div>
    <a className="whatsapp-float" href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer" dir={language === "ar" ? "rtl" : "ltr"} aria-label={whatsappLabel} title={whatsappLabel}>
      <span className="whatsapp-float-inner" dir="ltr">
        {language === "ar" ? (
          <>
            <span>{whatsappLabel}</span>
            <WhatsAppIcon />
          </>
        ) : (
          <>
            <WhatsAppIcon />
            <span>{whatsappLabel}</span>
          </>
        )}
      </span>
    </a>
  </footer>;
}

export function ProductCatalog({
  initialProducts,
  initialSettings = defaultSettings,
  searchParams,
}: {
  initialProducts: StoreProduct[];
  initialSettings?: typeof defaultSettings;
  searchParams: { q?: string; category?: string; offers?: string };
}) {
  const [language, setLanguage] = useState<Language>("ar");
  const [products, setProducts] = useState(initialProducts);
  const catalogMaxPrice = useMemo(
    () => Math.max(35000, ...products.map((product) => Math.ceil(product.price / 500) * 500)),
    [products],
  );
  const [search, setSearch] = useState(searchParams.q || "");
  const [category, setCategory] = useState(searchParams.category || "");
  const [offersOnly, setOffersOnly] = useState(searchParams.offers === "true");
  const [brand, setBrand] = useState("");
  const [processor, setProcessor] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");
  const [maxPriceOverride, setMaxPriceOverride] = useState<number | null>(null);
  const maxPrice = maxPriceOverride ?? catalogMaxPrice;
  const [sort, setSort] = useState("featured");
  const [settings, setSettings] = useState(initialSettings);
  useEffect(() => {
    queueMicrotask(() => {
      const lang = readLanguage();
      setLanguage(lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    });
    fetch("/api/products", { cache: "no-store" }).then((response) => response.json()).then((data) => { if (data.products?.length) setProducts(data.products); }).catch((error) => console.error("Could not load products.", error));
    fetch("/api/settings", { cache: "no-store" }).then((response) => response.json()).then((data) => setSettings({ ...defaultSettings, ...data })).catch((error) => console.error("Could not load store settings.", error));
  }, []);
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", settings.accentColor);
    document.documentElement.style.setProperty("--accent-bright", settings.accentColor);
  }, [settings.accentColor]);
  const t = (key: keyof typeof copy.en) => translate(language, key);
  const waNumber = normalizeWhatsAppNumber(settings.whatsapp);
  const distinct = (key: keyof StoreProduct) => [...new Set(products.map((product) => String(product[key])).filter((value) => value && value !== "—"))];
  const resetAllFilters = () => {
    setSearch("");
    setCategory("");
    setOffersOnly(false);
    setBrand("");
    setProcessor("");
    setRam("");
    setStorage("");
    setMaxPriceOverride(null);
  };
  const filtered = useMemo(() => {
    const result = products.filter((p) => {
      const queryMatch = `${p.name} ${p.brand} ${p.processor} ${p.category} ${p.ram} ${p.storage}`.toLowerCase().includes(search.trim().toLowerCase());
      return queryMatch && (!category || p.category === category) && (!brand || p.brand === brand) && (!processor || p.processor === processor) && (!ram || p.ram === ram) && (!storage || p.storage === storage) && p.price <= maxPrice && (!offersOnly || Boolean(p.oldPrice && p.oldPrice > p.price));
    });
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "featured") result.sort((a, b) => Number(b.featured) - Number(a.featured));
    return result;
  }, [products, search, category, brand, processor, ram, storage, maxPrice, sort, offersOnly]);
  const options = (label: string, value: string, onChange: (value: string) => void, items: string[]) => <label className="filter-select"><span>{label}</span><select value={value} onChange={(event) => onChange(event.target.value)}><option value="">{t("all")}</option>{items.map((item) => <option value={item} key={item}>{label === t("category") ? categoryLabel(item, language) : item}</option>)}</select></label>;
  return <div dir={language === "ar" ? "rtl" : "ltr"} className="storefront"><StoreHeader language={language} setLanguage={(value) => { setLanguage(value); localStorage.setItem("pcstore-language", value); document.documentElement.lang = value; document.documentElement.dir = value === "ar" ? "rtl" : "ltr"; }} storeName={settings.storeName} whatsapp={waNumber} logo={settings.logo} /><main className="catalog-page"><div className="catalog-heading"><div><span className="section-eyebrow">{t("searchResults")}</span><h1>{search ? `${t("searchResults")}: ${search}` : t("catalogTitle")}</h1><p>{filtered.length} {t("results")}</p></div><Link className="catalog-back" href="/">{t("home")} <ArrowRight size={15} /></Link></div><div className="catalog-layout"><aside className="filter-panel"><div className="filter-title"><span><Search size={16} /> {t("filters")}</span><button type="button" onClick={resetAllFilters} aria-label={t("resetFilters")}>×</button></div><label className="filter-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("search")} /></label>{options(t("category"), category, setCategory, distinct("category"))}{options(t("brand"), brand, setBrand, distinct("brand"))}{options(t("processor"), processor, setProcessor, distinct("processor"))}{options(t("ram"), ram, setRam, distinct("ram"))}{options(t("storage"), storage, setStorage, distinct("storage"))}<label className="filter-checkbox"><input type="checkbox" checked={offersOnly} onChange={(event) => setOffersOnly(event.target.checked)} /><span>{t("offersOnly")}</span></label><label className="price-filter"><span>{t("price")} <b>{money(maxPrice)}</b></span><input type="range" min="500" max={catalogMaxPrice} step="500" value={maxPrice} onChange={(event) => setMaxPriceOverride(Number(event.target.value))} /></label><div className="filter-reassurance"><ShieldCheck size={17} /><span>{t("warranty")}</span></div></aside><section className="catalog-results"><div className="catalog-toolbar"><span>{filtered.length} {t("results")}</span><label>{t("sort")}<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">{t("sortFeatured")}</option><option value="low">{t("sortLow")}</option><option value="high">{t("sortHigh")}</option><option value="newest">{t("sortNewest")}</option></select><ChevronDown size={14} /></label></div>{filtered.length ? <div className="product-grid catalog-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} language={language} whatsapp={waNumber} />)}</div> : <div className="no-results"><Search size={30} /><h2>{t("noResults")}</h2><button type="button" className="button button-outline" onClick={resetAllFilters}>{t("resetFilters")}</button></div>}</section></div></main><Footer language={language} storeName={settings.storeName} whatsapp={waNumber} logo={settings.logo} /></div>;
}

export function ProductDetail({
  product,
  initialSettings = defaultSettings,
}: {
  product: StoreProduct;
  initialSettings?: typeof defaultSettings;
}) {
  const [language, setLanguage] = useState<Language>("ar");
  const [settings, setSettings] = useState(initialSettings);
  const [activeTab, setActiveTab] = useState<"specs" | "description">("specs");
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const imageSrc = failedImageUrl === product.image ? defaultSettings.logo : product.image || defaultSettings.logo;
  useEffect(() => {
    queueMicrotask(() => {
      const lang = readLanguage(); setLanguage(lang);
      document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    });
    fetch("/api/settings", { cache: "no-store" }).then((response) => response.json()).then((data) => setSettings({ ...defaultSettings, ...data })).catch((error) => console.error("Could not load store settings.", error));
  }, []);
  const t = (key: keyof typeof copy.en) => translate(language, key);
  const waNumber = normalizeWhatsAppNumber(settings.whatsapp);
  const isAvailable = product.available && product.stock > 0;
  const specRows: Array<[keyof typeof copy.en, string]> = (
    [
      ["brand", product.brand],
      ["category", categoryLabel(product.category, language)],
      ["processor", product.processor],
      ["ram", product.ram],
      ["storage", product.storage],
      ["graphics", product.graphics],
      ["display", product.display],
      ["availabilityLabel", `${isAvailable ? t("inStock") : t("outOfStock")} (${product.stock})`],
    ] as Array<[keyof typeof copy.en, string]>
  ).filter(([, value]) => Boolean(value && value.trim() && value.trim() !== "—"));
  const message = `${t("WhatsAppMessage")} ${product.name} — ${money(product.price)}`;
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", settings.accentColor);
    document.documentElement.style.setProperty("--accent-bright", settings.accentColor);
    if (settings.favicon) {
      let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!icon) { icon = document.createElement("link"); icon.rel = "icon"; document.head.appendChild(icon); }
      icon.href = settings.favicon;
    }
  }, [settings.accentColor, settings.favicon]);
  return <div dir={language === "ar" ? "rtl" : "ltr"} className="storefront"><StoreHeader language={language} setLanguage={(value) => { setLanguage(value); localStorage.setItem("pcstore-language", value); document.documentElement.lang = value; document.documentElement.dir = value === "ar" ? "rtl" : "ltr"; }} storeName={settings.storeName} whatsapp={waNumber} logo={settings.logo} /><main className="detail-page"><Link className="back-link" href="/products"><ChevronRight size={16} /> {t("back")}</Link><div className="detail-grid"><div className="detail-image"><Image src={imageSrc} alt={product.name} width={1100} height={850} sizes="(max-width: 760px) 90vw, 50vw" priority unoptimized onError={() => setFailedImageUrl(product.image)} />{product.demo && <span className="detail-demo"><span />{t("demo")}</span>}{product.oldPrice && <span className="product-badge detail-badge">{t("promo")}</span>}</div><div className="detail-info"><span className="detail-brand">{product.brand} <span>·</span> {categoryLabel(product.category, language)}</span><h1>{product.name}</h1><p className="detail-short">{localizedDescription(product, language)}</p><div className="detail-price">{money(product.price)} {product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><div className="detail-availability"><span className={isAvailable ? "status-dot" : "status-dot status-off"} />{isAvailable ? t("inStock") : t("outOfStock")} <span>·</span> {t("stock")}: {product.stock}</div><a className="button button-whatsapp" href={`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><Headphones size={18} />{t("whatsapp")}</a><div className="detail-assurances"><div><ShieldCheck size={16} /><span><strong>{t("warranty")}</strong><small>{t("warrantyDetail")}</small></span></div><div><Truck size={16} /><span><strong>{t("delivery")}</strong><small>{t("deliveryDetail")}</small></span></div><div><Headphones size={16} /><span><strong>{t("exchange")}</strong><small>{t("exchangeDetail")}</small></span></div></div>{product.demo && <p className="detail-demo-notice"><ShieldCheck size={15} />{t("demoNotice")}</p>}</div></div><section className="detail-more"><div className="detail-tabs"><button className={activeTab === "specs" ? "active" : ""} onClick={() => setActiveTab("specs")}>{t("specs")}</button><button className={activeTab === "description" ? "active" : ""} onClick={() => setActiveTab("description")}>{t("description")}</button></div>{activeTab === "specs" ? <div className="spec-table">{specRows.map(([label, value]) => <div className="spec-row" key={label}><span>{t(label)}</span><strong>{value}</strong></div>)}</div> : <p className="detail-description">{product.description}</p>}</section></main><Footer language={language} storeName={settings.storeName} whatsapp={waNumber} logo={settings.logo} /></div>;
}
