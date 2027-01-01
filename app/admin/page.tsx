"use client";

import {
  ArrowUpLeft, BadgePercent, Boxes, Check, ChevronLeft, CirclePlus, Gauge, ImagePlus, Languages,
  LayoutDashboard, LogOut, Package, Pencil, Plus, Settings2, ShieldCheck, Trash2, Upload, X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { defaultSettings, formatMadPrice, StoreProduct } from "@/lib/demo-products";
import { isValidImageReference } from "@/lib/store-data";
import { Language, categoryLabel, readLanguage } from "@/components/Storefront";
import { translateAdmin } from "@/lib/admin-copy";

type Section = "overview" | "products" | "categories" | "offers" | "settings" | "security";
type Settings = typeof defaultSettings;
type ProductForm = Omit<StoreProduct, "id" | "slug" | "demo">;
const blank: ProductForm = { name: "", brand: "", category: "Laptops", processor: "", ram: "", storage: "", graphics: "", display: "", price: 0, oldPrice: null, stock: 0, available: true, featured: false, badge: null, description: "", image: "" };
const navigation: Array<{ id: Section; label: string; icon: typeof Package }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: Boxes },
  { id: "offers", label: "Promotions", icon: BadgePercent },
  { id: "settings", label: "Store appearance", icon: Settings2 },
  { id: "security", label: "Security", icon: ShieldCheck },
];
const money = formatMadPrice;

export default function AdminPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>("ar");
  const [section, setSection] = useState<Section>("overview");
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<StoreProduct | null>(null);
  const [form, setForm] = useState<ProductForm>(blank);
  const [busy, setBusy] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [productResponse, settingsResponse] = await Promise.all([
        fetch("/api/admin/products", { cache: "no-store" }),
        fetch("/api/admin/settings", { cache: "no-store" }),
      ]);
      const [productData, settingsData] = await Promise.all([productResponse.json(), settingsResponse.json()]);
      if (productResponse.status === 401 || settingsResponse.status === 401) { router.replace("/"); return; }
      if (!productResponse.ok) throw new Error(productData.error || "Could not load products.");
      if (!settingsResponse.ok) throw new Error(settingsData.error || "Could not load settings.");
      setProducts(productData.products);
      setCategories(productData.categories.length ? productData.categories : settingsData.categories);
      const nextSettings = { ...defaultSettings, ...settingsData.settings };
      setSettings(nextSettings);
      document.documentElement.style.setProperty("--accent", nextSettings.accentColor);
      document.documentElement.style.setProperty("--accent-bright", nextSettings.accentColor);
      setError("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load dashboard.");
    } finally {
      setLoading(false);
    }
  }, [router]);
  useEffect(() => { queueMicrotask(() => { void refresh(); }); }, [refresh]);

  const stats = useMemo(() => ({
    stock: products.reduce((sum, product) => sum + product.stock, 0),
    offers: products.filter((product) => product.oldPrice && product.oldPrice > product.price).length,
    inventory: products.reduce((sum, product) => sum + product.stock * product.price, 0),
  }), [products]);
  const t = (text: string) => translateAdmin(language, text);

  useEffect(() => {
    const selected = readLanguage();
    queueMicrotask(() => setLanguage(selected));
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
  }, []);

  function createProduct() {
    setEditing(null);
    setForm({ ...blank, category: categories[0] || "Laptops" });
  }
  function editProduct(product: StoreProduct) {
    setEditing(product);
    setForm({
      name: product.name, brand: product.brand, category: product.category,
      processor: product.processor, ram: product.ram, storage: product.storage,
      graphics: product.graphics, display: product.display, price: product.price,
      oldPrice: product.oldPrice, stock: product.stock, available: product.available,
      featured: product.featured, badge: product.badge, description: product.description,
      image: product.image,
    });
  }
  async function saveProduct(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch(editing ? `/api/admin/products/${editing.id}` : "/api/admin/products", {
        method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, oldPrice: form.oldPrice || null, badge: form.badge || null }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save product.");
      setNotice(editing ? "Product updated." : "Product added.");
      setForm(blank); setEditing(null); await refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save product."); }
    finally { setBusy(false); }
  }
  async function deleteProduct(product: StoreProduct) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    const response = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Could not delete product."); return; }
    setNotice("Product deleted."); await refresh();
  }
  async function saveSettings(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (
      !isValidImageReference(settings.logo) ||
      !isValidImageReference(settings.favicon) ||
      !isValidImageReference(settings.heroBackground)
    ) {
      setError("Enter a valid image URL (https://...) or upload an image.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Could not save settings.");
        return;
      }
      const saved = { ...defaultSettings, ...result.settings };
      setSettings(saved);
      document.documentElement.style.setProperty("--accent", saved.accentColor);
      document.documentElement.style.setProperty("--accent-bright", saved.accentColor);
      setNotice("Store settings saved.");
      router.refresh();
    } catch {
      setError("Could not save settings.");
    } finally {
      setBusy(false);
    }
  }
  async function addCategory(event: FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: categoryName }) });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Could not add category."); return; }
    setCategoryName(""); setNotice("Category added."); await refresh();
  }
  async function deleteCategory(name: string) {
    const response = await fetch(`/api/admin/categories?name=${encodeURIComponent(name)}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Could not remove category."); return; }
    setNotice("Category removed."); await refresh();
  }
  async function changePassword(event: FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/password", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentPassword, newPassword }) });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Could not update password."); return; }
    setCurrentPassword(""); setNewPassword(""); setNotice("Password updated.");
  }
  async function logout() { await fetch("/api/admin/auth", { method: "DELETE" }); router.replace("/"); }

  return <div dir={language === "ar" ? "rtl" : "ltr"} className="admin-shell">
    <aside className="admin-sidebar">
      <div className="admin-brand"><Image className="admin-brand-logo" src={settings.logo || defaultSettings.logo} alt="" width={40} height={40} unoptimized /><span><strong>{settings.storeName}</strong><small>{t("STORE CONTROL")}</small></span></div>
      <span className="admin-nav-label">{t("MANAGEMENT")}</span>
      <nav className="admin-navigation">{navigation.map(({ id, label, icon: Icon }) => <button key={id} title={t(label)} aria-label={t(label)} className={section === id ? "active" : ""} onClick={() => { setSection(id); setNotice(""); setError(""); }}><Icon size={17} />{t(label)}{section === id && <ChevronLeft size={15} />}</button>)}</nav>
      <div className="admin-sidebar-bottom"><Link href="/" className="store-preview"><ArrowUpLeft size={16} />{t("View storefront")}</Link><button onClick={logout} className="logout-button"><LogOut size={16} />{t("Log out")}</button><span className="admin-version">{t("PC STORE · ADMIN CONSOLE")}</span></div>
    </aside>
    <main className="admin-main">
      <header className="admin-topbar">
        <div className="admin-breadcrumb">PC STORE <ChevronLeft size={14} /><span>{t(navigation.find((item) => item.id === section)?.label ?? "Overview")}</span></div>
        <div className="admin-topbar-actions">
          <label className="admin-language-select" aria-label={language === "ar" ? "اللغة" : language === "fr" ? "Langue" : "Language"}>
            <Languages size={16} />
            <select value={language} onChange={(event) => {
              const next = event.target.value as Language;
              setLanguage(next);
              localStorage.setItem("pcstore-language", next);
              document.documentElement.lang = next;
              document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
            }}>
              <option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option>
            </select>
          </label>
          <div className="admin-profile"><span className="admin-online" />{t("Changes sync instantly")}<span className="admin-avatar">A</span></div>
        </div>
      </header>
      <div className="admin-content">
        <div className="admin-page-heading"><div><span className="section-eyebrow">{t("STORE MANAGEMENT")}</span><h1>{section === "overview" ? t("Good day, Admin.") : t(navigation.find((item) => item.id === section)?.label ?? "Overview")}</h1><p>{t(section === "overview" ? "Here’s what’s happening with your store today." : "Manage your storefront and keep your catalog up to date.")}</p></div>{section === "products" && <button className="admin-primary" onClick={createProduct}><Plus size={16} />{t("Add product")}</button>}</div>
        {error && <div className="admin-alert error-alert"><X size={16} />{t(error)}<button onClick={() => setError("")} aria-label={t("Cancel")}><X size={15} /></button></div>}
        {notice && <div className="admin-alert success-alert"><Check size={16} />{t(notice)}<button onClick={() => setNotice("")} aria-label={t("Cancel")}><X size={15} /></button></div>}
        {loading ? <div className="admin-loading"><span className="loading-spinner" />{t("Loading store data…")}</div> : <>
          {section === "overview" && <Overview language={language} products={products} stats={stats} go={setSection} edit={(product) => { setSection("products"); editProduct(product); }} />}
          {section === "products" && <ProductsSection language={language} products={products} edit={editProduct} remove={deleteProduct} />}
          {section === "categories" && <CategoriesSection language={language} categories={categories} products={products} name={categoryName} setName={setCategoryName} add={addCategory} remove={deleteCategory} />}
          {section === "offers" && <OffersSection language={language} products={products} edit={(product) => { editProduct(product); setSection("products"); }} />}
          {section === "settings" && <SettingsSection language={language} settings={settings} setSettings={setSettings} busy={busy} submit={saveSettings} />}
          {section === "security" && <SecuritySection language={language} current={currentPassword} next={newPassword} setCurrent={setCurrentPassword} setNext={setNewPassword} submit={changePassword} logout={logout} />}
        </>}
      </div>
    </main>
    {section === "products" && (editing || form !== blank) && <ProductEditor language={language} product={form} setProduct={setForm} categories={categories} busy={busy} editing={Boolean(editing)} close={() => { setEditing(null); setForm(blank); }} submit={saveProduct} />}
  </div>;
}

function Overview({ language, products, stats, go, edit }: { language: Language; products: StoreProduct[]; stats: { stock: number; offers: number; inventory: number }; go: (section: Section) => void; edit: (product: StoreProduct) => void }) {
  const t = (text: string) => translateAdmin(language, text);
  const demoCount = products.filter((product) => product.demo).length;
  const demoFootnote =
    language === "ar"
      ? `${demoCount} منتجاً تجريبياً. عدّل أي منتج لإضافة منتجاتك الحقيقية وإزالة الشارة التجريبية.`
      : language === "fr"
        ? `${demoCount} produit(s) de démonstration. Modifiez un produit pour le publier sans badge démo.`
        : `${demoCount} sample demo listing(s). Edit any listing to make it your own.`;
  return <>
    <div className="stats-grid">
      <Stat language={language} label="Total products" value={products.length.toString().padStart(2, "0")} detail="Active catalog listings" icon={Package} />
      <Stat language={language} label="Units in stock" value={stats.stock.toLocaleString()} detail="Across all products" icon={Boxes} />
      <Stat language={language} label="Active promotions" value={stats.offers.toString().padStart(2, "0")} detail="Products with a markdown" icon={BadgePercent} />
      <Stat language={language} label="Stock value" value={money(stats.inventory)} detail="Retail value of available stock" icon={Gauge} />
    </div>
    <div className="admin-overview-grid">
      <section className="admin-panel"><div className="panel-heading"><div><span className="section-eyebrow">{t("CATALOG OVERVIEW")}</span><h2>{t("Recently updated")}</h2></div><button className="panel-text-link" onClick={() => go("products")}>{t("Manage products")} <ArrowUpLeft size={15} /></button></div><ProductTable language={language} products={products.slice(0, 5)} edit={edit} remove={() => go("products")} compact /></section>
      <section className="admin-panel"><div className="panel-heading"><div><span className="section-eyebrow">{t("QUICK ACTIONS")}</span><h2>{t("Keep your store fresh")}</h2></div></div><div className="quick-actions">
        <button onClick={() => go("products")}><span><CirclePlus size={18} /></span><div><strong>{t("Add a product")}</strong><small>{t("Expand your catalog")}</small></div><ChevronLeft size={16} /></button>
        <button onClick={() => go("offers")}><span><BadgePercent size={18} /></span><div><strong>{t("Update promotions")}</strong><small>{t("Manage special prices")}</small></div><ChevronLeft size={16} /></button>
        <button onClick={() => go("settings")}><span><Settings2 size={18} /></span><div><strong>{t("Store appearance")}</strong><small>{t("Brand identity")}</small></div><ChevronLeft size={16} /></button>
      </div><div className="admin-tip"><ShieldCheck size={17} /><span><strong>{t("Demo listings are clearly marked")}</strong><small>{t("Your public storefront labels all sample products.")}</small></span></div></section>
    </div>
    {demoCount > 0 && <div className="admin-footnote"><i />{demoFootnote}</div>}
  </>;
}

function Stat({ language, label, value, detail, icon: Icon }: { language: Language; label: string; value: string; detail: string; icon: typeof Package }) {
  return <article className="stat-card"><div className="stat-top"><span>{translateAdmin(language, label)}</span><i><Icon size={17} /></i></div><strong>{value}</strong><small>{translateAdmin(language, detail)}</small><span className="stat-sparkline" /></article>;
}

function ProductsSection({ language, products, edit, remove }: { language: Language; products: StoreProduct[]; edit: (product: StoreProduct) => void; remove: (product: StoreProduct) => void }) {
  const t = (text: string) => translateAdmin(language, text);
  const [query, setQuery] = useState("");
  const visible = products.filter((product) => `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="admin-panel admin-product-panel"><div className="panel-heading"><div><span className="section-eyebrow">{t("PRODUCT INVENTORY")}</span><h2>{t("All products")} <span className="table-count">{products.length}</span></h2></div><label className="admin-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("Search products…")} /></label></div><ProductTable language={language} products={visible} edit={edit} remove={remove} /></section>;
}

function ProductTable({ language, products, edit, remove, compact = false }: { language: Language; products: StoreProduct[]; edit: (product: StoreProduct) => void; remove: (product: StoreProduct) => void; compact?: boolean }) {
  const t = (text: string) => translateAdmin(language, text);
  return <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>{t("PRODUCT")}</th><th>{t("CATEGORY")}</th><th>{t("PRICE")}</th><th>{t("STOCK")}</th><th>{t("STATUS")}</th><th /></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><div className="admin-product-cell"><Image src={product.image} alt="" width={74} height={70} unoptimized /><span><strong>{product.name}</strong><small>{product.brand} {product.demo && <em>{t("DEMO")}</em>}</small></span></div></td><td>{categoryLabel(product.category, language)}</td><td><strong>{money(product.price)}</strong>{product.oldPrice && <del className="table-old-price">{money(product.oldPrice)}</del>}</td><td><span className={product.stock < 3 ? "stock-low" : "stock-ok"}>{product.stock} {t("units")}</span></td><td><span className={`table-status ${product.available && product.stock > 0 ? "status-live" : "status-paused"}`}><i />{t(product.available && product.stock > 0 ? "Available" : "Unavailable")}</span></td><td><div className="table-actions"><button onClick={() => edit(product)} aria-label={t("Edit product")}><Pencil size={15} /></button>{!compact && <button onClick={() => remove(product)} aria-label={language === "ar" ? "حذف المنتج" : language === "fr" ? "Supprimer le produit" : "Delete product"}><Trash2 size={15} /></button>}</div></td></tr>)}</tbody></table>{products.length === 0 && <div className="empty-table">{t("No products found.")}</div>}</div>;
}

function CategoriesSection({ language, categories, products, name, setName, add, remove }: { language: Language; categories: string[]; products: StoreProduct[]; name: string; setName: (value: string) => void; add: (event: FormEvent) => void; remove: (name: string) => void }) {
  const t = (text: string) => translateAdmin(language, text);
  return <div className="admin-two-column">
    <section className="admin-panel"><div className="panel-heading"><div><span className="section-eyebrow">{t("PRODUCT TAXONOMY")}</span><h2>{t("Store categories")}</h2></div></div><div className="category-admin-list">
      {categories.map((category) => {
        const count = products.filter((product) => product.category === category).length;
        return <div className="category-admin-item" key={category}><span className="category-admin-icon"><Boxes size={18} /></span><div><strong>{categoryLabel(category, language)}</strong><small>{count} {t(count === 1 ? "product" : "products")}</small></div><button onClick={() => remove(category)} aria-label={language === "ar" ? `حذف ${categoryLabel(category, language)}` : language === "fr" ? `Supprimer ${categoryLabel(category, language)}` : `Remove ${categoryLabel(category, language)}`}><Trash2 size={15} /></button></div>;
      })}
    </div></section>
    <section className="admin-panel"><div className="panel-heading"><div><span className="section-eyebrow">{t("NEW COLLECTION")}</span><h2>{t("Add a category")}</h2></div></div><p className="settings-intro">{t("Categories currently in use can’t be deleted.")}</p><form className="admin-form" onSubmit={add}><label>{t("Category name")}<input value={name} onChange={(event) => setName(event.target.value)} placeholder={t("e.g. Workstations")} required minLength={2} maxLength={100} /></label><button className="admin-primary"><Plus size={15} />{t("Add category")}</button></form></section>
  </div>;
}

function OffersSection({ language, products, edit }: { language: Language; products: StoreProduct[]; edit: (product: StoreProduct) => void }) {
  const t = (text: string) => translateAdmin(language, text);
  const offers = products.filter((product) => product.oldPrice && product.oldPrice > product.price);
  return <section className="admin-panel"><div className="panel-heading"><div><span className="section-eyebrow">{t("PROMOTIONAL PRICING")}</span><h2>{t("Active offers")} <span className="table-count">{offers.length}</span></h2></div><p className="panel-subtext">{t("Set a previous price to publish a promotion.")}</p></div>{offers.length ? <div className="offer-admin-list">{offers.map((product) => <div className="offer-admin-item" key={product.id}><Image src={product.image} alt="" width={78} height={78} unoptimized /><span className="offer-admin-product"><strong>{product.name}</strong><small>{product.brand} · {categoryLabel(product.category, language)}</small></span><span className="offer-old-price">{money(product.oldPrice || 0)}</span><span className="offer-new-price">{money(product.price)}</span><span className="offer-saving">-{Math.round((1 - product.price / (product.oldPrice || product.price)) * 100)}%</span><button onClick={() => edit(product)}><Pencil size={15} />{t("Edit offer")}</button></div>)}</div> : <div className="empty-state"><BadgePercent size={27} /><h3>{t("No active offers")}</h3><p>{t("Add a previous price to any product to create a promotion.")}</p></div>}</section>;
}

function SettingsSection({ language, settings, setSettings, busy, submit }: { language: Language; settings: Settings; setSettings: (value: Settings) => void; busy: boolean; submit: (event: FormEvent) => void }) {
  const t = (text: string) => translateAdmin(language, text);
  const update = (key: keyof Settings, value: string) => setSettings({ ...settings, [key]: value });
  return <form className="settings-layout" onSubmit={submit}>
    <div className="settings-column">
      <section className="admin-panel">
        <div className="panel-heading"><div><span className="section-eyebrow">{t("BRAND IDENTITY")}</span><h2>{t("Make it yours")}</h2></div><span className="settings-panel-icon"><Settings2 size={18} /></span></div>
        <p className="settings-intro">{t("Changes are reflected across your public store as soon as you save.")}</p>
        <div className="admin-form settings-form">
          <label>{t("Store name")}<input value={settings.storeName} onChange={(event) => update("storeName", event.target.value)} required minLength={2} maxLength={60} /></label>
          <label>{t("WhatsApp number")}<input value={settings.whatsapp} onChange={(event) => update("whatsapp", event.target.value)} placeholder="212602318801" required /></label>
          <UploadField language={language} label={t("Logo image")} value={settings.logo} defaultValue={defaultSettings.logo} isLogo onChange={(value) => update("logo", value)} />
          <UploadField language={language} label={t("Favicon image")} value={settings.favicon} defaultValue={defaultSettings.favicon} isLogo onChange={(value) => update("favicon", value)} />
          <label>{t("Accent color")}<span className="color-control"><input type="color" value={settings.accentColor} onChange={(event) => update("accentColor", event.target.value)} /><input value={settings.accentColor} onChange={(event) => update("accentColor", event.target.value)} /></span></label>
        </div>
      </section>
      <section className="admin-panel">
        <div className="panel-heading"><div><span className="section-eyebrow">{t("HOMEPAGE STORY")}</span><h2>{t("Hero section")}</h2></div></div>
        <div className="admin-form settings-form">
          <label>{t("Hero headline (Arabic)")}<input dir="rtl" value={settings.heroTitle} onChange={(event) => update("heroTitle", event.target.value)} required /></label>
          <label>{t("Hero subtitle (Arabic)")}<textarea dir="rtl" rows={2} value={settings.heroSubtitle} onChange={(event) => update("heroSubtitle", event.target.value)} /></label>
          <UploadField language={language} label={t("Hero background image")} value={settings.heroBackground} defaultValue={defaultSettings.heroBackground} onChange={(value) => update("heroBackground", value)} />
        </div>
      </section>
      <button className="admin-primary settings-save" disabled={busy}><Check size={16} />{busy ? t("Saving…") : t("Save changes")}</button>
    </div>
    <aside className="settings-preview">
      <div className="preview-top"><span>{t("LIVE PREVIEW")}</span><span className="preview-live"><i />{t("LIVE")}</span></div>
      <div className="preview-card">
        <div className="preview-card-image" aria-hidden="true" style={{ backgroundImage: `url("${settings.heroBackground || defaultSettings.heroBackground}")` }} />
        <span className="preview-logo"><Image src={settings.logo || defaultSettings.logo} alt="" width={28} height={28} unoptimized />{settings.storeName}</span><h3>{settings.heroTitle}</h3><span className="preview-button" style={{ backgroundColor: settings.accentColor }}>{t("EXPLORER")} <ArrowUpLeft size={12} /></span>
      </div>
      <p>{t("Updates appear on your storefront when saved.")}</p>
    </aside>
  </form>;
}

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

function UploadField({
  language,
  label,
  value,
  defaultValue,
  isLogo = false,
  onChange,
}: {
  language: Language;
  label: string;
  value: string;
  defaultValue: string;
  isLogo?: boolean;
  onChange: (value: string) => void;
}) {
  const t = (text: string) => translateAdmin(language, text);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadNotice, setUploadNotice] = useState("");
  const [previewBroken, setPreviewBroken] = useState(false);

  const previewUrl = value.trim() || defaultValue;
  const urlValid = isValidImageReference(value);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setUploadNotice("");
    if (!ALLOWED_IMAGE_TYPES.has(file.type) || file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      setError(t("Upload a JPG, PNG, WebP or AVIF image under 4 MB."));
      event.target.value = "";
      return;
    }
    const form = new FormData();
    form.append("file", file);
    setUploading(true);
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(t(result.error || "Upload failed."));
      setPreviewBroken(false);
      onChange(result.url);
      setUploadNotice(t("Image uploaded. Click Save changes to apply."));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("Upload failed."));
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return <label>
    {label}
    <span className="upload-field">
      <input
        value={value}
        onChange={(event) => {
          setError("");
          setUploadNotice("");
          setPreviewBroken(false);
          onChange(event.target.value);
        }}
        placeholder={t("https://… or upload an image")}
      />
      <label className="upload-button">
        <Upload size={14} />{uploading ? t("Uploading…") : t("Upload")}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={upload} disabled={uploading} />
      </label>
    </span>
    {previewUrl && urlValid && !previewBroken && (
      <div className="upload-preview-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewUrl}
          alt={t("Live preview")}
          className={`upload-preview-thumb${isLogo ? " is-logo" : ""}`}
          onError={() => setPreviewBroken(true)}
        />
        <span className="upload-preview-meta">{t("Live preview")}</span>
        {value.trim() && value.trim() !== defaultValue && (
          <button
            type="button"
            className="upload-reset-btn"
            onClick={() => {
              setError("");
              setUploadNotice("");
              setPreviewBroken(false);
              onChange(defaultValue);
            }}
          >
            {t("Reset default")}
          </button>
        )}
      </div>
    )}
    {!urlValid && <small className="upload-error">{t("Enter a valid image URL (https://...) or upload an image.")}</small>}
    {previewBroken && urlValid && <small className="upload-error">{t("Could not load image preview from this URL.")}</small>}
    {uploadNotice && <small className="upload-success">{uploadNotice}</small>}
    {error && <small className="upload-error">{error}</small>}
  </label>;
}

function SecuritySection({ language, current, next, setCurrent, setNext, submit, logout }: { language: Language; current: string; next: string; setCurrent: (value: string) => void; setNext: (value: string) => void; submit: (event: FormEvent) => void; logout: () => void }) {
  const t = (text: string) => translateAdmin(language, text);
  return <div className="security-layout"><section className="admin-panel security-panel"><div className="security-icon"><ShieldCheck size={21} /></div><span className="section-eyebrow">{t("ACCOUNT PROTECTION")}</span><h2>{t("Change admin password")}</h2><p>{t("Choose at least 8 characters for a strong password, or use the configured initial password. Passwords are securely hashed and never stored in plain text.")}</p><form className="admin-form" onSubmit={submit}><label>{t("Current password")}<input type="password" value={current} onChange={(event) => setCurrent(event.target.value)} autoComplete="current-password" required /></label><label>{t("New password")}<input type="password" value={next} onChange={(event) => setNext(event.target.value)} autoComplete="new-password" minLength={4} maxLength={128} required /></label><button className="admin-primary">{t("Update password")} <ArrowUpLeft size={15} /></button></form></section><section className="security-side"><div className="admin-panel security-info"><ShieldCheck size={20} /><h3>{t("Your session is protected")}</h3><p>{t("HTTP-only session cookie. Automatically expires after 8 hours.")}</p><div className="security-divider" /><span><i />{t("Active session")}</span></div><button className="admin-logout-card" onClick={logout}><LogOut size={18} /><span><strong>{t("Sign out securely")}</strong><small>{t("End your admin session on this device.")}</small></span><ChevronLeft size={16} /></button></section></div>;
}

function ProductEditor({ language, product, setProduct, categories, busy, editing, close, submit }: { language: Language; product: ProductForm; setProduct: (value: ProductForm) => void; categories: string[]; busy: boolean; editing: boolean; close: () => void; submit: (event: FormEvent) => void }) {
  const t = (text: string) => translateAdmin(language, text);
  const update = (key: keyof ProductForm, value: string | number | boolean | null) => setProduct({ ...product, [key]: value });
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    setUploadError("");
    if (!ALLOWED_IMAGE_TYPES.has(file.type) || file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      setUploadError(t("Upload a JPG, PNG, WebP or AVIF image under 4 MB."));
      event.target.value = "";
      return;
    }
    const form = new FormData(); form.append("file", file); setUploading(true);
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body: form });
      const result = await response.json(); if (!response.ok) throw new Error(t(result.error || "Upload failed."));
      update("image", result.url);
    } catch (reason) { setUploadError(reason instanceof Error ? reason.message : t("Upload failed.")); }
    finally { setUploading(false); event.target.value = ""; }
  }
  const fields: Array<[keyof ProductForm, string]> = [["processor", "Processor"], ["ram", "RAM"], ["storage", "Storage"], ["graphics", "Graphics card"], ["display", "Display"]];
  return <div className="editor-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><section className="product-editor"><header><div><span className="section-eyebrow">{t(editing ? "EDIT LISTING" : "NEW LISTING")}</span><h2>{t(editing ? "Edit product" : "Add a product")}</h2></div><button type="button" onClick={close} aria-label={language === "ar" ? "إغلاق" : language === "fr" ? "Fermer" : "Close"}><X size={18} /></button></header><form onSubmit={submit}><div className="editor-scroll"><div className="editor-grid"><label>{t("Product name")}<input value={product.name} onChange={(e) => update("name", e.target.value)} required /></label><label>{t("Brand")}<input value={product.brand} onChange={(e) => update("brand", e.target.value)} required /></label><label>{t("Category")}<select value={product.category} onChange={(e) => update("category", e.target.value)}>{categories.map((category) => <option key={category} value={category}>{categoryLabel(category, language)}</option>)}</select></label><label>{t("Price (MAD)")}<input type="number" min="0" value={product.price} onChange={(e) => update("price", Number(e.target.value))} required /></label><label>{t("Previous price (MAD)")}<input type="number" min="0" value={product.oldPrice ?? ""} onChange={(e) => update("oldPrice", e.target.value ? Number(e.target.value) : null)} /></label><label>{t("Stock quantity")}<input type="number" min="0" value={product.stock} onChange={(e) => update("stock", Number(e.target.value))} required /></label>{fields.map(([key, label]) => <label key={key}>{t(label)}<input value={String(product[key])} onChange={(e) => update(key, e.target.value)} /></label>)}<label>{t("Promotion badge")}<input value={product.badge || ""} onChange={(e) => update("badge", e.target.value || null)} placeholder={t("NEW, PROMO…")} /></label><label className="editor-wide">{t("Image URL")}<input value={product.image} onChange={(e) => update("image", e.target.value)} required /></label></div><div className="editor-image-upload"><span><ImagePlus size={17} /> {t("Product image")} <small>{t("JPG, PNG, WebP · max. 5 MB")}</small></span><label className="upload-button"><Upload size={14} />{uploading ? t("Uploading…") : t("Choose image")}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={upload} disabled={uploading} /></label></div>{uploadError && <p className="upload-error">{uploadError}</p>}<label className="editor-description">{t("Description")}<textarea rows={4} value={product.description} onChange={(e) => update("description", e.target.value)} required /></label><div className="editor-switches"><label><input type="checkbox" checked={product.available} onChange={(e) => update("available", e.target.checked)} /><span className="switch-look" />{t("Available")}</label><label><input type="checkbox" checked={product.featured} onChange={(e) => update("featured", e.target.checked)} /><span className="switch-look" />{t("Featured product")}</label></div></div><footer><button className="admin-cancel" type="button" onClick={close}>{t("Cancel")}</button><button className="admin-primary" disabled={busy}>{busy ? t("Saving…") : editing ? t("Save changes") : t("Create product")} <Check size={15} /></button></footer></form></section></div>;
}
