export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  price: number;
  salePrice: number | null;
  image: string;
  images: string[];
  categorySlug: string;
  compatibility: string[];
  shortDescription: string;
  description: string;
  stock: number;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  specs: Record<string, string>;
  sku: string;
  warranty?: string | null;
  shippingInfo?: string | null;
};

export const categories = [
  { name: "VR Headsets", slug: "vr-headsets", description: "Meta Quest headsets and VR systems. Confirm model, region, and bundle contents before purchase.", image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1200&q=80" },
  { name: "Meta Quest 3 Accessories", slug: "meta-quest-3-accessories", description: "Accessories selected for Meta Quest 3 compatibility.", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80" },
  { name: "Meta Quest 3S Accessories", slug: "meta-quest-3s-accessories", description: "Accessories selected for Meta Quest 3S compatibility.", image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Controllers & Replacement Parts", slug: "vr-controllers", description: "Controllers, grips, straps, and replacement parts.", image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Head Straps", slug: "vr-head-straps", description: "Comfort and balance upgrades for longer sessions.", image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Facial Interfaces", slug: "vr-facial-interfaces", description: "Face cushions and interface replacements for comfort and hygiene.", image: "https://images.unsplash.com/photo-1626387346567-68d0c1ee4f58?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Charging Stations", slug: "vr-charging-stations", description: "Charging docks and power solutions for headset and controllers.", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Carrying Cases", slug: "vr-carrying-cases", description: "Protective storage and travel cases for VR gear.", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Gaming Accessories", slug: "vr-gaming-accessories", description: "Immersive accessories for VR gameplay and simulation.", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80" },
  { name: "VR Protection Accessories", slug: "vr-protection-accessories", description: "Lens covers, shells, and protective essentials.", image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=80" },
];

const img = {
  headset: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1200&q=80",
  headset2: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80",
  headset3: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=1200&q=80",
  vrplay: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=1200&q=80",
  gaming: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80",
  tech: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
  controller: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=1200&q=80",
  charge: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80",
  lens: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=80",
  setup: "https://images.unsplash.com/photo-1626387346567-68d0c1ee4f58?auto=format&fit=crop&w=1200&q=80",
};

export const products: ProductCardData[] = [
  {
    id: "p1", name: "Meta Quest 3 (512GB) VR Headset", slug: "meta-quest-3-512gb", sku: "VR-HS-Q3-512", brand: "Meta",
    price: 219999, salePrice: null, image: img.headset, images: [img.headset, img.headset2, img.vrplay],
    categorySlug: "vr-headsets", compatibility: ["Meta Quest 3"],
    shortDescription: "Mixed reality headset with premium clarity and comfort. Verify regional package contents before ordering.",
    description: "The Meta Quest 3 delivers immersive VR and mixed reality in a standalone headset. This listing is for the headset device (sample catalog entry for development). Compatibility and included accessories depend on the manufacturer package; always confirm the exact box contents and regional warranty terms before purchase. As an independent retailer, VR Store is not affiliated with or endorsed by Meta.",
    stock: 6, featured: true, bestSeller: true, newArrival: false,
    specs: { "Model": "Meta Quest 3", "Storage": "512GB", "Type": "Standalone VR/MR", "Connectivity": "Wi-Fi / USB-C" },
    warranty: "Manufacturer warranty terms vary by region.", shippingInfo: "Ships in protective packaging. Delivery times shown at checkout.",
  },
  {
    id: "p2", name: "Meta Quest 3S (128GB) VR Headset", slug: "meta-quest-3s-128gb", sku: "VR-HS-Q3S-128", brand: "Meta",
    price: 139999, salePrice: 134999, image: img.headset3, images: [img.headset3, img.headset, img.vrplay],
    categorySlug: "vr-headsets", compatibility: ["Meta Quest 3S"],
    shortDescription: "Accessible mixed reality with Quest performance. Confirm included accessories and region.",
    description: "Meta Quest 3S brings mixed reality to an accessible price point (sample catalog entry). Package contents and warranty vary by region. VR Store is an independent retailer and is not affiliated with Meta.",
    stock: 10, featured: true, bestSeller: true, newArrival: true,
    specs: { "Model": "Meta Quest 3S", "Storage": "128GB", "Type": "Standalone VR/MR", "Connectivity": "Wi-Fi / USB-C" },
    warranty: "Manufacturer warranty terms vary by region.", shippingInfo: "Ships in protective packaging.",
  },
  {
    id: "p3", name: "Elite Comfort Head Strap for Quest 3/3S", slug: "elite-comfort-head-strap-quest-3", sku: "VR-STRAP-ELITE-Q3", brand: "VR Store Essentials",
    price: 8499, salePrice: 7499, image: img.vrplay, images: [img.vrplay, img.headset2, img.setup],
    categorySlug: "vr-head-straps", compatibility: ["Meta Quest 3", "Meta Quest 3S"],
    shortDescription: "Balanced support with a rigid rear frame and soft top strap for longer play sessions.",
    description: "A comfort-focused head strap designed to improve weight distribution for Meta Quest 3 and Quest 3S. The rigid side arms and cushioned rear pad help reduce facial pressure during extended sessions. Compatibility: Meta Quest 3 / 3S (confirm fit for your exact model).",
    stock: 25, featured: true, bestSeller: true, newArrival: false,
    specs: { "Compatibility": "Meta Quest 3, Meta Quest 3S", "Material": "ABS + PU foam", "Adjustment": "Dial fit", "Weight": "Approx. 320g" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days (Pakistan).",
  },
  {
    id: "p4", name: "Silicone Facial Interface & Light Blocker (Quest 3)", slug: "silicone-facial-interface-quest-3", sku: "VR-FACE-SIL-Q3", brand: "VR Store Essentials",
    price: 4999, salePrice: null, image: img.setup, images: [img.setup, img.headset, img.vrplay],
    categorySlug: "vr-facial-interfaces", compatibility: ["Meta Quest 3"],
    shortDescription: "Sweat-resistant silicone face cover with light-blocking nose guard for Quest 3.",
    description: "A washable silicone facial interface made for Meta Quest 3. Helps with sweat management and hygiene, especially for active games. Includes a light blocker for improved immersion. Not listed for Quest 3S unless specified by the manufacturer.",
    stock: 40, featured: false, bestSeller: true, newArrival: false,
    specs: { "Compatibility": "Meta Quest 3", "Material": "Silicone", "Washable": "Yes", "Includes": "Face cover + nose guard" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p5", name: "Dual Charging Dock for Quest 3/3S", slug: "dual-charging-dock-quest-3", sku: "VR-CHRG-DOCK-Q3", brand: "VR Store Essentials",
    price: 12999, salePrice: 11499, image: img.charge, images: [img.charge, img.headset2, img.tech],
    categorySlug: "vr-charging-stations", compatibility: ["Meta Quest 3", "Meta Quest 3S"],
    shortDescription: "Charge headset and controllers in one place. Includes magnetic contacts; check adapter requirements.",
    description: "A compact charging dock for Meta Quest 3/3S headsets and controllers. Designed to keep your setup ready and organized. Power adapter requirements may vary by bundle; verify what is included on this product page before purchase.",
    stock: 18, featured: true, bestSeller: false, newArrival: true,
    specs: { "Compatibility": "Meta Quest 3, Meta Quest 3S", "Slots": "Headset + 2 controllers", "Connection": "USB-C", "Indicator": "LED status" },
    warranty: "30-day limited warranty (store).", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p6", name: "Hard Travel Case for Quest 3/3S", slug: "hard-travel-case-quest-3", sku: "VR-CASE-HARD-Q3", brand: "VR Store Essentials",
    price: 6999, salePrice: null, image: img.tech, images: [img.tech, img.headset3, img.lens],
    categorySlug: "vr-carrying-cases", compatibility: ["Meta Quest 3", "Meta Quest 3S"],
    shortDescription: "Molded hard-shell case with fitted compartments for headset, controllers, and cable.",
    description: "Protect your Meta Quest 3 or 3S with a hard-shell travel case. The molded interior helps keep the headset and controllers secure during transport. Check internal dimensions if using third-party straps.",
    stock: 30, featured: false, bestSeller: true, newArrival: false,
    specs: { "Compatibility": "Meta Quest 3, Meta Quest 3S", "Material": "EVA hard shell", "Storage": "Headset, controllers, cable", "Closure": "Double zipper" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p7", name: "Controller Grip Covers with Knuckle Straps (Quest 3/3S)", slug: "controller-grip-covers-quest-3", sku: "VR-CTRL-GRIP-Q3", brand: "VR Store Essentials",
    price: 3499, salePrice: 2999, image: img.controller, images: [img.controller, img.gaming, img.vrplay],
    categorySlug: "vr-controllers", compatibility: ["Meta Quest 3", "Meta Quest 3S"],
    shortDescription: "Non-slip silicone grips with adjustable knuckle straps for confident gameplay.",
    description: "Silicone controller grip covers designed for Meta Quest 3/3S Touch Plus controllers. Textured surface improves grip, while adjustable knuckle straps let you relax your hands during active games. Controllers not included.",
    stock: 50, featured: true, bestSeller: true, newArrival: false,
    specs: { "Compatibility": "Quest 3/3S Touch Plus controllers", "Material": "Silicone + nylon strap", "Pack": "Pair (L+R)", "Color": "Black" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p8", name: "VR Lens Protector Cover (Quest 3/3S)", slug: "vr-lens-protector-cover-quest-3", sku: "VR-PROT-LENS-Q3", brand: "VR Store Essentials",
    price: 1499, salePrice: null, image: img.lens, images: [img.lens, img.headset, img.tech],
    categorySlug: "vr-protection-accessories", compatibility: ["Meta Quest 3", "Meta Quest 3S"],
    shortDescription: "Soft microfiber lens cover to help protect lenses from dust and scratches when stored.",
    description: "A simple, essential lens cover for Meta Quest 3/3S. Helps protect lenses from dust and accidental scratches during storage. Do not leave in direct sunlight inside the headset, as lenses can focus light and damage the display.",
    stock: 80, featured: false, bestSeller: false, newArrival: true,
    specs: { "Compatibility": "Meta Quest 3, Meta Quest 3S", "Material": "Microfiber / foam", "Use": "Storage protection only", "Note": "Keep headset out of direct sunlight" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p9", name: "VR Gaming Gun Stock for Quest 3/3S Controllers", slug: "vr-gaming-gun-stock-quest-3", sku: "VR-GAME-STOCK-Q3", brand: "VR Store Essentials",
    price: 9999, salePrice: 8999, image: img.gaming, images: [img.gaming, img.controller, img.vrplay],
    categorySlug: "vr-gaming-accessories", compatibility: ["Meta Quest 3", "Meta Quest 3S"],
    shortDescription: "Adjustable gun stock for FPS titles. Improves stability and aiming consistency.",
    description: "An adjustable gun stock accessory for Meta Quest 3/3S controllers, designed for FPS and shooter games. Provides a more stable platform for aiming. Compatible with supported Touch Plus controller mounts; verify game comfort settings and guardian space before use.",
    stock: 12, featured: false, bestSeller: false, newArrival: true,
    specs: { "Compatibility": "Quest 3/3S Touch Plus controllers", "Material": "ABS", "Adjustment": "Length/angle adjustable", "Use": "FPS/shooter games" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p10", name: "USB-C Link & Charging Cable (5m)", slug: "usb-c-link-charging-cable-5m", sku: "VR-CABLE-USBC-5M", brand: "VR Store Essentials",
    price: 3999, salePrice: null, image: img.charge, images: [img.charge, img.tech, img.headset2],
    categorySlug: "vr-protection-accessories", compatibility: ["Meta Quest 3", "Meta Quest 3S", "USB-C VR devices"],
    shortDescription: "Flexible 5m USB-C cable for charging and compatible PC link setups. Check device power requirements.",
    description: "A 5-meter USB-C cable suitable for charging and compatible link setups. Data/charging performance depends on your source device and port. Confirm your headset/PC requirements before using for PC VR.",
    stock: 35, featured: false, bestSeller: false, newArrival: false,
    specs: { "Length": "5m", "Connector": "USB-C to USB-C", "Use": "Charging / compatible link", "Color": "Black" },
    warranty: "30-day limited warranty (store).", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p11", name: "Quest 3S Starter Protection Bundle", slug: "quest-3s-starter-protection-bundle", sku: "VR-BNDL-Q3S-START", brand: "VR Store Essentials",
    price: 8999, salePrice: 7999, image: img.headset3, images: [img.headset3, img.lens, img.controller],
    categorySlug: "meta-quest-3s-accessories", compatibility: ["Meta Quest 3S"],
    shortDescription: "Lens cover, controller grips, and face cover — essentials to protect a new Quest 3S.",
    description: "A practical starter bundle for Meta Quest 3S owners: includes a lens cover, controller grip covers, and a washable face cover. Bundle contents are listed on this page; images are illustrative. Designed for Meta Quest 3S.",
    stock: 15, featured: true, bestSeller: false, newArrival: true,
    specs: { "Compatibility": "Meta Quest 3S", "Includes": "Lens cover, grip covers, face cover", "SKU Type": "Bundle" },
    warranty: "7-day replacement for manufacturing defects.", shippingInfo: "Standard delivery 2-5 business days.",
  },
  {
    id: "p12", name: "Quest 3 Comfort & Charging Bundle", slug: "quest-3-comfort-charging-bundle", sku: "VR-BNDL-Q3-COMF", brand: "VR Store Essentials",
    price: 19999, salePrice: 17999, image: img.headset2, images: [img.headset2, img.charge, img.vrplay],
    categorySlug: "meta-quest-3-accessories", compatibility: ["Meta Quest 3"],
    shortDescription: "Elite strap + charging dock combo for a more comfortable, always-ready Quest 3 setup.",
    description: "A comfort and convenience bundle for Meta Quest 3: includes an elite comfort head strap and a dual charging dock. Check individual product listings for exact specifications and included components.",
    stock: 9, featured: true, bestSeller: false, newArrival: false,
    specs: { "Compatibility": "Meta Quest 3", "Includes": "Elite strap, charging dock", "SKU Type": "Bundle" },
    warranty: "See individual component warranties.", shippingInfo: "Standard delivery 2-5 business days.",
  },
];
