export type NavItem = { label: string; href: string; description?: string };

export const mainNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Meta Quest 3", href: "/meta-quest-3-accessories" },
  { label: "Meta Quest 3S", href: "/meta-quest-3s-accessories" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Deals", href: "/deals" },
  { label: "Guides", href: "/blog" },
];

export const categoryNav = [
  { label: "VR Headsets", href: "/vr-headsets", description: "Explore Meta Quest headsets and compatible systems." },
  { label: "Head Straps", href: "/vr-head-straps", description: "Comfort and balance upgrades for longer sessions." },
  { label: "Facial Interfaces", href: "/vr-facial-interfaces", description: "Hygienic, comfortable face cushions and covers." },
  { label: "Controllers & Parts", href: "/vr-controllers", description: "Controllers, grips, and replacement components." },
  { label: "Charging Stations", href: "/vr-charging-stations", description: "Dock, charge, and display your gear." },
  { label: "Carrying Cases", href: "/vr-carrying-cases", description: "Protect your setup at home and on the go." },
  { label: "Gaming Accessories", href: "/vr-gaming-accessories", description: "Immersive add-ons for VR games and play." },
  { label: "Protection", href: "/vr-protection-accessories", description: "Lens covers, shells, and cable management." },
];

export const deviceNav = [
  { label: "Meta Quest 3", href: "/meta-quest-3-accessories" },
  { label: "Meta Quest 3S", href: "/meta-quest-3s-accessories" },
  { label: "Shop by Device", href: "/shop?device=all" },
];
