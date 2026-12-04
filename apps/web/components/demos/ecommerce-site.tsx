"use client";

import * as React from "react";
import { H2, H3, Lead, Muted } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Avatar } from "@/components/ui/avatar";
import { Tabs } from "@/components/ui/tabs";
import { Breadcrumb } from "@/components/ui/navigation";
import { Progress, Separator } from "@/components/ui/feedback";
import { Accordion } from "@/components/ui/accordion";
import { Table } from "@/components/ui/data-display";
import { ArrowLeft, Minus, Plus, RotateCcw, ShieldCheck, ShoppingCart, SlidersHorizontal, Star, Truck } from "lucide-react";

type Page = "home" | "products" | "product-detail" | "cart" | "orders" | "profile" | "contact";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  desc: string;
  colors: string[];
  specs: Array<[string, string]>;
  image: string;
  badge?: string;
};

function makeProductSvg(bg: string, accent: string, shape: "lamp" | "keyboard" | "chair" | "dock" | "mat" | "mug" | "mouse" | "arm") {
  const shapes: Record<string, string> = {
    lamp: `<path d="M120 55 L175 95 H65 Z" fill="${accent}"/><rect x="115" y="95" width="10" height="65" fill="${accent}"/><rect x="85" y="160" width="70" height="10" rx="5" fill="${accent}"/>`,
    keyboard: `<rect x="40" y="75" width="160" height="70" rx="8" fill="${accent}"/><rect x="52" y="88" width="18" height="14" rx="2" fill="${bg}"/><rect x="76" y="88" width="18" height="14" rx="2" fill="${bg}"/><rect x="100" y="88" width="18" height="14" rx="2" fill="${bg}"/><rect x="124" y="88" width="18" height="14" rx="2" fill="${bg}"/><rect x="148" y="88" width="40" height="14" rx="2" fill="${bg}"/><rect x="70" y="114" width="100" height="14" rx="2" fill="${bg}"/>`,
    chair: `<rect x="82" y="45" width="76" height="68" rx="12" fill="${accent}"/><rect x="72" y="118" width="96" height="16" rx="6" fill="${accent}"/><rect x="115" y="134" width="10" height="34" fill="${accent}"/><rect x="88" y="168" width="64" height="8" rx="4" fill="${accent}"/>`,
    dock: `<rect x="50" y="92" width="140" height="36" rx="6" fill="${accent}"/><circle cx="72" cy="110" r="5" fill="${bg}"/><rect x="88" y="106" width="24" height="8" rx="2" fill="${bg}"/><rect x="122" y="106" width="24" height="8" rx="2" fill="${bg}"/><rect x="156" y="106" width="18" height="8" rx="2" fill="${bg}"/>`,
    mat: `<rect x="35" y="65" width="170" height="90" rx="10" fill="${accent}"/><rect x="45" y="75" width="150" height="70" rx="6" fill="none" stroke="${bg}" stroke-width="2" stroke-dasharray="6 4"/>`,
    mug: `<rect x="78" y="72" width="74" height="80" rx="8" fill="${accent}"/><path d="M152 88 H168 C178 88 178 128 168 128 H152" fill="none" stroke="${accent}" stroke-width="10"/>`,
    mouse: `<rect x="92" y="55" width="56" height="105" rx="28" fill="${accent}"/><rect x="117" y="72" width="6" height="20" rx="3" fill="${bg}"/>`,
    arm: `<rect x="55" y="50" width="90" height="62" rx="6" fill="${accent}"/><rect x="95" y="112" width="10" height="50" fill="${accent}"/><rect x="75" y="162" width="50" height="8" rx="4" fill="${accent}"/>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 210"><rect width="240" height="210" fill="${bg}"/>${shapes[shape]}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const PRODUCTS: Product[] = [
  {
    id: 1, name: "Minimal Desk Lamp", category: "Home", price: 68, rating: 4.9, reviews: 128, inStock: true,
    desc: "Warm dimmable LED aluminum lamp with stepless touch brightness.",
    colors: ["Matte Black", "Brushed Silver", "Warm Sand"],
    specs: [["Material", "Anodized Aluminum"], ["Brightness", "800 Lumens (2700K–5000K)"], ["Dimensions", "42 × 15 cm"], ["Warranty", "2 Years"]],
    image: makeProductSvg("#f4f4f5", "#18181b", "lamp"), badge: "Best Seller",
  },
  {
    id: 2, name: "Mechanical Keyboard 75%", category: "Tech", price: 149, rating: 4.8, reviews: 94, inStock: true,
    desc: "Hot-swappable wireless mechanical keyboard with PBT keycaps and gasket mount.",
    colors: ["Graphite", "Chalk White"],
    specs: [["Switches", "Tactile Silent Brown"], ["Connectivity", "USB-C / Bluetooth 5.3"], ["Battery", "4000 mAh (180 hrs)"], ["Warranty", "2 Years"]],
    image: makeProductSvg("#e4e4e7", "#27272a", "keyboard"), badge: "New",
  },
  {
    id: 3, name: "Ergonomic Office Chair", category: "Home", price: 320, rating: 4.7, reviews: 215, inStock: true,
    desc: "Breathable mesh task chair with dynamic lumbar support and 4D armrests.",
    colors: ["Charcoal", "Slate Gray"],
    specs: [["Max Load", "136 kg / 300 lbs"], ["Recline", "90°–135° Lockable"], ["Frame", "Die-cast Aluminum"], ["Warranty", "5 Years"]],
    image: makeProductSvg("#f4f4f5", "#3f3f46", "chair"),
  },
  {
    id: 4, name: "USB-C Studio Dock", category: "Tech", price: 119, rating: 4.9, reviews: 76, inStock: true,
    desc: "11-in-1 100W Power Delivery hub supporting dual 4K 60Hz displays and SD UHS-II.",
    colors: ["Space Gray", "Silver"],
    specs: [["Ports", "11 (HDMI, DP, 2.5GbE, USB-A/C)"], ["Power Delivery", "100W Host Charging"], ["Enclosure", "CNC Aluminum"], ["Warranty", "2 Years"]],
    image: makeProductSvg("#e4e4e7", "#18181b", "dock"),
  },
  {
    id: 5, name: "Wool Felt Desk Mat", category: "Accessories", price: 39, rating: 4.6, reviews: 63, inStock: true,
    desc: "3mm Merino wool felt desk pad with anti-slip backing and stitched edges.",
    colors: ["Heather Gray", "Anthracite"],
    specs: [["Dimensions", "90 × 40 cm"], ["Thickness", "3.5 mm"], ["Material", "100% Merino Wool"], ["Care", "Spot Clean"]],
    image: makeProductSvg("#f4f4f5", "#52525b", "mat"),
  },
  {
    id: 6, name: "Ceramic Pour-Over Set", category: "Home", price: 54, rating: 4.8, reviews: 41, inStock: false,
    desc: "Hand-glazed matte stoneware coffee dripper and matching server.",
    colors: ["Stone White", "Obsidian"],
    specs: [["Capacity", "500 ml"], ["Material", "Kiln-fired Stoneware"], ["Dishwasher", "Safe"], ["Origin", "Kyoto, JP"]],
    image: makeProductSvg("#e4e4e7", "#27272a", "mug"), badge: "Out of Stock",
  },
  {
    id: 7, name: "Precision Wireless Mouse", category: "Tech", price: 79, rating: 4.8, reviews: 112, inStock: true,
    desc: "Lightweight 58g ergonomic wireless mouse with silent optical switches.",
    colors: ["Matte Black", "Off White"],
    specs: [["Sensor", "26,000 DPI Optical"], ["Weight", "58 grams"], ["Battery", "90 hours USB-C"], ["Warranty", "2 Years"]],
    image: makeProductSvg("#f4f4f5", "#18181b", "mouse"),
  },
  {
    id: 8, name: "Aluminum Monitor Arm", category: "Accessories", price: 135, rating: 4.7, reviews: 54, inStock: true,
    desc: "Gas-spring single monitor arm supporting 17\"–34\" ultrawide displays.",
    colors: ["Matte Black", "Silver"],
    specs: [["VESA", "75×75 / 100×100 mm"], ["Weight Range", "2–11 kg"], ["Cable Routing", "Integrated"], ["Warranty", "3 Years"]],
    image: makeProductSvg("#e4e4e7", "#3f3f46", "arm"),
  },
];

export function EcommerceSite({ onNotify }: { onNotify: (msg: string) => void }) {
  const [page, setPage] = React.useState<Page>("home");
  const [activeProductId, setActiveProductId] = React.useState<number>(1);
  const [selectedColor, setSelectedColor] = React.useState<string>("");
  const [detailQty, setDetailQty] = React.useState<number>(1);

  const [category, setCategory] = React.useState("all");
  const [maxPrice, setMaxPrice] = React.useState(350);
  const [minRating, setMinRating] = React.useState("all");
  const [inStockOnly, setInStockOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState("featured");
  const [search, setSearch] = React.useState("");

  const [promo, setPromo] = React.useState("");
  const [discount, setDiscount] = React.useState(0);
  const [shippingMethod, setShippingMethod] = React.useState("standard");
  const [cart, setCart] = React.useState<Array<{ product: Product; qty: number }>>([
    { product: PRODUCTS[0], qty: 1 },
    { product: PRODUCTS[1], qty: 1 },
  ]);
  const [orders, setOrders] = React.useState([
    { id: "#ORD-4021", date: "Dec 02, 2026", items: "2 items", status: "Shipped", total: "$217.00", progress: 75 },
    { id: "#ORD-3988", date: "Nov 18, 2026", items: "1 item", status: "Delivered", total: "$320.00", progress: 100 },
  ]);
  const [emailAlerts, setEmailAlerts] = React.useState(true);
  const [smsAlerts, setSmsAlerts] = React.useState(false);

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shippingCost = cart.length === 0 ? 0 : shippingMethod === "express" ? 24 : 12;
  const grandTotal = Math.max(0, subtotal - discount + shippingCost);

  function openProduct(p: Product) {
    setActiveProductId(p.id);
    setSelectedColor(p.colors[0]);
    setDetailQty(1);
    setPage("product-detail");
  }

  function addToCart(product: Product, qty = 1) {
    if (!product.inStock) {
      onNotify(`${product.name} is currently out of stock`);
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { product, qty }];
    });
    onNotify(`Added ${qty} × "${product.name}" to cart`);
  }

  function updateQty(id: number, delta: number) {
    setCart((prev) => prev.map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  }

  function applyPromo() {
    if (promo.trim().toUpperCase() === "SAVE10") {
      setDiscount(Math.round(subtotal * 0.1));
      onNotify("Promo SAVE10 applied (10% off)!");
    } else {
      onNotify("Try code SAVE10 for 10% off");
    }
  }

  function placeOrder() {
    if (cart.length === 0) return;
    const nextOrder = {
      id: `#ORD-${Math.floor(4022 + Math.random() * 900)}`,
      date: "Dec 04, 2026",
      items: `${totalItems} item(s)`,
      status: "Processing",
      total: `$${grandTotal.toFixed(2)}`,
      progress: 25,
    };
    setOrders((prev) => [nextOrder, ...prev]);
    setCart([]);
    setDiscount(0);
    setPage("orders");
    onNotify(`Order ${nextOrder.id} placed!`);
  }

  function clearFilters() {
    setCategory("all");
    setMaxPrice(350);
    setMinRating("all");
    setInStockOnly(false);
    setSearch("");
    setSortBy("featured");
  }

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = category === "all" || p.category.toLowerCase() === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    const matchStock = !inStockOnly || p.inStock;
    const matchRating = minRating === "all" || p.rating >= Number(minRating);
    return matchCat && matchSearch && matchPrice && matchStock && matchRating;
  }).sort((a, b) =>
    sortBy === "low" ? a.price - b.price : sortBy === "high" ? b.price - a.price : sortBy === "rating" ? b.rating - a.rating : a.id - b.id
  );

  const activeProduct = PRODUCTS.find((p) => p.id === activeProductId) ?? PRODUCTS[0];

  return (
    <div className="rounded-lg border border-border bg-background overflow-hidden">
      <div className="bg-primary text-primary-foreground text-center py-1.5 px-4 text-xs font-medium">
        Free shipping on orders over $150 • Use code <strong>SAVE10</strong> for 10% off
      </div>

      {/* Storefront Navbar */}
      <header className="border-b border-border px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => setPage("home")} className="font-extrabold text-lg text-foreground cursor-pointer">
          NORDIC STORE
        </button>
        <nav className="flex flex-wrap gap-1">
          {(["home", "products", "cart", "orders", "profile", "contact"] as Page[]).map((p) => (
            <Button key={p} size="sm" variant={page === p || (page === "product-detail" && p === "products") ? "secondary" : "ghost"} onClick={() => setPage(p)}>
              {p === "cart" ? (
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>Cart ({totalItems})</span>
                </span>
              ) : (
                p.charAt(0).toUpperCase() + p.slice(1)
              )}
            </Button>
          ))}
        </nav>
      </header>

      <div className="p-6 sm:p-8 grid gap-10">
        {/* HOME PAGE */}
        {page === "home" && (
          <>
            <section className="text-center py-12 px-6 rounded-lg bg-secondary grid gap-4 justify-items-center">
              <Badge variant="primary">Winter Collection 2026</Badge>
              <H2 className="text-3xl sm:text-4xl max-w-2xl">Minimalist Gear for Modern Workspaces</H2>
              <Lead className="max-w-xl">Thoughtfully crafted desk essentials, lighting, and tech accessories designed to elevate focus.</Lead>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => setPage("products")}>Shop All Products</Button>
                <Button size="lg" variant="outline" onClick={() => setPage("contact")}>Contact Support</Button>
              </div>
            </section>

            <section className="grid gap-4">
              <div className="flex items-center justify-between">
                <H3>Best Sellers</H3>
                <Button variant="link" onClick={() => setPage("products")}>Browse all {PRODUCTS.length} products →</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <Card key={p.id} className="overflow-hidden flex flex-col">
                    <div className="cursor-pointer border-b border-border" onClick={() => openProduct(p)}>
                      <img src={p.image} alt={p.name} className="w-full h-44 object-cover block" />
                    </div>
                    <CardHeader className="flex-1">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{p.category}</Badge>
                        <span className="font-bold">${p.price}</span>
                      </div>
                      <button type="button" onClick={() => openProduct(p)} className="text-left cursor-pointer mt-1.5">
                        <CardTitle>{p.name}</CardTitle>
                      </button>
                      <CardDescription>{p.desc}</CardDescription>
                    </CardHeader>
                    <CardFooter className="gap-2">
                      <Button variant="outline" size="sm" onClick={() => openProduct(p)}>Details</Button>
                      <Button className="flex-1" size="sm" onClick={() => addToCart(p)}>Add to Cart</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card><CardHeader><Truck className="h-5 w-5 text-muted-foreground mb-1" /><CardTitle>Free Shipping</CardTitle><CardDescription>On all orders over $150 worldwide.</CardDescription></CardHeader></Card>
              <Card><CardHeader><RotateCcw className="h-5 w-5 text-muted-foreground mb-1" /><CardTitle>30-Day Returns</CardTitle><CardDescription>Hassle-free returns and exchanges.</CardDescription></CardHeader></Card>
              <Card><CardHeader><ShieldCheck className="h-5 w-5 text-muted-foreground mb-1" /><CardTitle>2-Year Warranty</CardTitle><CardDescription>Guaranteed build quality on every item.</CardDescription></CardHeader></Card>
            </section>
          </>
        )}

        {/* PRODUCTS PAGE */}
        {page === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base inline-flex items-center gap-1.5"><SlidersHorizontal className="h-4 w-4" /> Filters</CardTitle>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>Clear</Button>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Field label="Search">
                  <Input placeholder="Search gear..." value={search} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} />
                </Field>
                <Field label="Category">
                  <Select value={category} onValueChange={setCategory}>
                    <option value="all">All Categories</option>
                    <option value="home">Home Office</option>
                    <option value="tech">Tech &amp; Audio</option>
                    <option value="accessories">Accessories</option>
                  </Select>
                </Field>
                <Field label={`Max Price: $${maxPrice}`}>
                  <Slider min={30} max={350} value={maxPrice} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMaxPrice(Number(e.target.value))} />
                </Field>
                <Field label="Minimum Rating">
                  <Select value={minRating} onValueChange={setMinRating}>
                    <option value="all">All Ratings</option>
                    <option value="4.8">4.8 ★ &amp; up</option>
                    <option value="4.5">4.5 ★ &amp; up</option>
                  </Select>
                </Field>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <Checkbox checked={inStockOnly} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInStockOnly(e.target.checked)} />
                  <span>In Stock Only</span>
                </label>
              </CardContent>
            </Card>

            <div className="grid gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <H3>Catalog ({filteredProducts.length} products)</H3>
                  <Muted>Click any product to view full specifications &amp; reviews.</Muted>
                </div>
                <div className="w-48">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <option value="featured">Sort: Featured</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </Select>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle>No matching products</CardTitle>
                    <CardDescription>Try adjusting your price or category filters.</CardDescription>
                  </CardHeader>
                  <CardFooter><Button variant="outline" onClick={clearFilters}>Reset Filters</Button></CardFooter>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredProducts.map((p) => (
                    <Card key={p.id} className="overflow-hidden flex flex-col">
                      <div className="relative cursor-pointer border-b border-border" onClick={() => openProduct(p)}>
                        <img src={p.image} alt={p.name} className="w-full h-40 object-cover block" />
                        {p.badge && (
                          <Badge variant={p.inStock ? "secondary" : "destructive"} className="absolute top-2.5 left-2.5">
                            {p.badge}
                          </Badge>
                        )}
                      </div>
                      <CardHeader className="flex-1">
                        <div className="flex items-center justify-between">
                          <Muted>{p.category} • ★ {p.rating}</Muted>
                          <span className="font-bold">${p.price}.00</span>
                        </div>
                        <button type="button" onClick={() => openProduct(p)} className="text-left cursor-pointer mt-1">
                          <CardTitle>{p.name}</CardTitle>
                        </button>
                        <CardDescription>{p.desc}</CardDescription>
                      </CardHeader>
                      <CardFooter className="gap-2">
                        <Button variant="outline" size="sm" onClick={() => openProduct(p)}>Details</Button>
                        <Button className="flex-1" size="sm" disabled={!p.inStock} onClick={() => addToCart(p)}>
                          {p.inStock ? "Add to Cart" : "Sold Out"}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PRODUCT DETAILS PAGE */}
        {page === "product-detail" && (
          <div className="grid gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Breadcrumb items={[{ label: "Home", href: "#home" }, { label: "Products", href: "#products" }, { label: activeProduct.name }]} />
              <Button variant="outline" size="sm" onClick={() => setPage("products")}>
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Products
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="grid gap-3">
                <div className="border border-border rounded-lg overflow-hidden">
                  <img src={activeProduct.image} alt={activeProduct.name} className="w-full h-80 object-cover block" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((thumb) => (
                    <div key={thumb} className={`border border-border rounded-md overflow-hidden ${thumb === 1 ? "opacity-100" : "opacity-70"}`}>
                      <img src={activeProduct.image} alt={`${activeProduct.name} view ${thumb}`} className="w-full h-20 object-cover block" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-5">
                <div>
                  <div className="flex gap-2 items-center">
                    <Badge variant="outline">{activeProduct.category}</Badge>
                    <Badge variant={activeProduct.inStock ? "secondary" : "destructive"}>
                      {activeProduct.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </div>
                  <H2 className="mt-2.5">{activeProduct.name}</H2>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-2xl font-bold">${activeProduct.price}.00</span>
                    <Muted className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-current text-amber-500" /> {activeProduct.rating} ({activeProduct.reviews} reviews)
                    </Muted>
                  </div>
                </div>

                <Lead className="text-base">{activeProduct.desc}</Lead>

                <Field label={`Finish: ${selectedColor || activeProduct.colors[0]}`}>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.colors.map((c) => (
                      <Button key={c} size="sm" variant={(selectedColor || activeProduct.colors[0]) === c ? "primary" : "outline"} onClick={() => setSelectedColor(c)}>
                        {c}
                      </Button>
                    ))}
                  </div>
                </Field>

                <Field label="Quantity">
                  <div className="inline-flex items-center gap-2">
                    <Button size="icon" variant="outline" aria-label="Decrease quantity" onClick={() => setDetailQty((q) => Math.max(1, q - 1))}><Minus className="h-3.5 w-3.5" /></Button>
                    <span className="w-7 text-center font-semibold">{detailQty}</span>
                    <Button size="icon" variant="outline" aria-label="Increase quantity" onClick={() => setDetailQty((q) => q + 1)}><Plus className="h-3.5 w-3.5" /></Button>
                  </div>
                </Field>

                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="flex-1" disabled={!activeProduct.inStock} onClick={() => addToCart(activeProduct, detailQty)}>
                    Add to Cart — ${(activeProduct.price * detailQty).toFixed(2)}
                  </Button>
                  <Button size="lg" variant="outline" disabled={!activeProduct.inStock} onClick={() => { addToCart(activeProduct, detailQty); setPage("cart"); }}>
                    Buy Now
                  </Button>
                </div>

                <Separator />

                <Tabs
                  tabs={[
                    { value: "specs", label: "Specifications", content: <Table headers={["Spec", "Value"]} rows={activeProduct.specs} /> },
                    { value: "shipping", label: "Shipping", content: <Muted>Free standard shipping on orders over $150. Dispatches within 24 hours with a 30-day return guarantee.</Muted> },
                    {
                      value: "reviews",
                      label: `Reviews (${activeProduct.reviews})`,
                      content: (
                        <div className="grid gap-3">
                          <Card><CardHeader><CardTitle className="text-sm">Alex L. — ★★★★★</CardTitle><CardDescription>Clean design, solid materials, and fast delivery.</CardDescription></CardHeader></Card>
                          <Card><CardHeader><CardTitle className="text-sm">Sofia M. — ★★★★★</CardTitle><CardDescription>Worth every penny for my daily setup.</CardDescription></CardHeader></Card>
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            </div>

            <section className="grid gap-4">
              <H3>You May Also Like</H3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PRODUCTS.filter((p) => p.id !== activeProduct.id).slice(0, 3).map((p) => (
                  <Card key={p.id} className="overflow-hidden cursor-pointer" onClick={() => openProduct(p)}>
                    <img src={p.image} alt={p.name} className="w-full h-32 object-cover block border-b border-border" />
                    <CardHeader>
                      <div className="flex justify-between">
                        <CardTitle className="text-base">{p.name}</CardTitle>
                        <span className="font-bold">${p.price}</span>
                      </div>
                      <Muted>★ {p.rating}</Muted>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* CART PAGE */}
        {page === "cart" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <Card>
              <CardHeader><CardTitle>Shopping Cart ({totalItems})</CardTitle><CardDescription>Adjust quantities or remove items.</CardDescription></CardHeader>
              <CardContent className="grid gap-3.5">
                {cart.length === 0 ? (
                  <div className="grid gap-3">
                    <Muted>Your cart is empty.</Muted>
                    <Button variant="outline" onClick={() => setPage("products")}>Browse Products</Button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between gap-3 pb-3 border-b border-border">
                      <div className="flex items-center gap-3">
                        <img src={item.product.image} alt={item.product.name} className="w-14 h-11 object-cover rounded-sm border border-border" />
                        <div>
                          <div className="font-semibold">{item.product.name}</div>
                          <Muted>${item.product.price}.00 • {item.product.category}</Muted>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button size="icon" variant="outline" aria-label="Decrease quantity" onClick={() => updateQty(item.product.id, -1)}><Minus className="h-3.5 w-3.5" /></Button>
                        <span className="w-5 text-center">{item.qty}</span>
                        <Button size="icon" variant="outline" aria-label="Increase quantity" onClick={() => updateQty(item.product.id, 1)}><Plus className="h-3.5 w-3.5" /></Button>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
              <CardContent className="grid gap-3.5">
                <Field label="Promo Code (try SAVE10)">
                  <div className="flex gap-2">
                    <Input placeholder="SAVE10" value={promo} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPromo(e.target.value)} />
                    <Button variant="outline" onClick={applyPromo}>Apply</Button>
                  </div>
                </Field>
                <Field label="Shipping Method">
                  <Select value={shippingMethod} onValueChange={setShippingMethod}>
                    <option value="standard">Standard (3–5 days) — $12</option>
                    <option value="express">Express (1–2 days) — $24</option>
                  </Select>
                </Field>
                <Separator />
                <div className="flex justify-between"><Muted>Subtotal</Muted><span>${subtotal.toFixed(2)}</span></div>
                {discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-${discount.toFixed(2)}</span></div>}
                <div className="flex justify-between"><Muted>Shipping</Muted><span>${shippingCost.toFixed(2)}</span></div>
                <Separator />
                <div className="flex justify-between font-bold text-base"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" disabled={cart.length === 0} onClick={placeOrder}>Place Order</Button>
              </CardFooter>
            </Card>
          </div>
        )}

        {/* ORDERS PAGE */}
        {page === "orders" && (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card><CardHeader><CardDescription>Total Orders</CardDescription><CardTitle className="text-2xl">{orders.length}</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Active Shipments</CardDescription><CardTitle className="text-2xl">{orders.filter((o) => o.status !== "Delivered").length}</CardTitle></CardHeader></Card>
              <Card><CardHeader><CardDescription>Reward Points</CardDescription><CardTitle className="text-2xl">1,420 pts</CardTitle></CardHeader></Card>
            </div>
            {orders[0] && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Latest Shipment ({orders[0].id})</CardTitle>
                    <Badge variant="primary">{orders[0].status}</Badge>
                  </div>
                  <CardDescription>Estimated delivery: Dec 07, 2026</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2">
                  <Progress value={orders[0].progress} />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Ordered</span><span>Packed</span><span>Shipped</span><span>Delivered</span>
                  </div>
                </CardContent>
              </Card>
            )}
            <Card>
              <CardHeader><CardTitle>Order History</CardTitle></CardHeader>
              <CardContent>
                <Table
                  headers={["Order ID", "Date", "Items", "Status", "Total"]}
                  rows={orders.map((o) => [
                    o.id,
                    o.date,
                    o.items,
                    <Badge key={o.id} variant={o.status === "Delivered" ? "secondary" : "primary"}>{o.status}</Badge>,
                    o.total,
                  ])}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* PROFILE PAGE */}
        {page === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <Avatar fallback="OM" />
                    <div><CardTitle>Olivia Martin</CardTitle><CardDescription>olivia.martin@example.com</CardDescription></div>
                  </div>
                  <Badge variant="secondary">Gold Member</Badge>
                </div>
              </CardHeader>
              <CardContent className="grid gap-3.5">
                <Field label="Full Name"><Input defaultValue="Olivia Martin" /></Field>
                <Field label="Phone"><Input defaultValue="+1 (555) 390-4411" /></Field>
                <Field label="Default Address"><Input defaultValue="742 Evergreen Terrace, New York, NY" /></Field>
              </CardContent>
              <CardFooter><Button onClick={() => onNotify("Profile updated!")}>Save Profile</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader><CardTitle>Preferences &amp; Payment</CardTitle><CardDescription>Manage notifications and saved cards.</CardDescription></CardHeader>
              <CardContent className="grid gap-4">
                <div className="p-3 border border-border rounded-md flex items-center justify-between">
                  <div><div className="font-semibold text-sm">Visa ending in 4242</div><Muted>Expires 08/2028</Muted></div>
                  <Badge variant="outline">Default</Badge>
                </div>
                <div className="flex items-center justify-between"><Muted>Email Order Updates</Muted><Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} /></div>
                <div className="flex items-center justify-between"><Muted>SMS Delivery Alerts</Muted><Switch checked={smsAlerts} onCheckedChange={setSmsAlerts} /></div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* CONTACT PAGE */}
        {page === "contact" && (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card><CardHeader><CardTitle>Email Support</CardTitle><CardDescription>support@nordicstore.dev</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Phone Hotline</CardTitle><CardDescription>+1 (800) 555-0199</CardDescription></CardHeader></Card>
              <Card><CardHeader><CardTitle>Flagship Store</CardTitle><CardDescription>120 Mercer St, SoHo, NY</CardDescription></CardHeader></Card>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader><CardTitle>Send a Message</CardTitle><CardDescription>Average response time: 2 hours.</CardDescription></CardHeader>
                <CardContent className="grid gap-3.5">
                  <Field label="Name"><Input placeholder="Your name" /></Field>
                  <Field label="Order Number (optional)"><Input placeholder="#ORD-4021" /></Field>
                  <Field label="Message"><Textarea placeholder="How can we help?" /></Field>
                </CardContent>
                <CardFooter><Button onClick={() => onNotify("Support message sent!")}>Send Message</Button></CardFooter>
              </Card>
              <Card>
                <CardHeader><CardTitle>Frequently Asked Questions</CardTitle></CardHeader>
                <CardContent>
                  <Accordion items={[{ id: "1", title: "How long does shipping take?", content: "Standard delivery takes 3–5 business days; Express takes 1–2 days." }, { id: "2", title: "What is your return policy?", content: "30-day free returns on all unopened or gently used items." }, { id: "3", title: "Do you ship internationally?", content: "Yes, we ship to over 45 countries worldwide." }]} />
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-border px-6 py-5 flex flex-wrap items-center justify-between gap-3 bg-secondary">
        <Muted>© 2026 Nordic Store — Built with Evident UI &amp; Tailwind CSS</Muted>
        <div className="flex gap-2">
          <Button variant="link" size="sm" onClick={() => setPage("products")}>Shop</Button>
          <Button variant="link" size="sm" onClick={() => setPage("orders")}>Track Order</Button>
          <Button variant="link" size="sm" onClick={() => setPage("contact")}>Support</Button>
        </div>
      </footer>
    </div>
  );
}
