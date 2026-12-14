export type Post = { slug:string; title:string; excerpt:string; category:string; date:string; content:string; image:string };
const img = {
  a: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1400&q=80",
  b: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1400&q=80",
  c: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=1400&q=80",
  d: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1400&q=80",
};
export const posts: Post[] = [
  { slug:"best-meta-quest-3-accessories-2026", title:"Best Meta Quest 3 Accessories to Upgrade Comfort and Play (2026)", excerpt:"A practical guide to the accessories that make the biggest difference on Quest 3: comfort, battery, protection, and control.", category:"Meta Quest Guides", date:"2026-05-10", image: img.a, content: `## Start with comfort
A better head strap is the single most noticeable upgrade for most Quest 3 players. It improves balance and reduces face pressure during longer sessions.

## Protect the lenses
Lens covers and a good case prevent the most common (and costly) damage. Never leave lenses exposed to direct sunlight.

## Keep it charged
A charging dock makes it easy to keep your headset and controllers ready. Check what's included in the dock bundle (some require your own adapter).

## Improve control
Grip covers and knuckle straps add confidence in active games. Look for silicone that doesn't block tracking sensors.

## Buy for compatibility
Always confirm the product is listed for your exact model (Quest 3 vs Quest 3S) before ordering.` },
  { slug:"quest-3-vs-quest-3s-accessories", title:"Quest 3 vs Quest 3S: Which Accessories Fit and What to Buy First", excerpt:"Understand compatibility and the smartest first upgrades for each headset.", category:"VR Accessories Buying Guides", date:"2026-05-08", image: img.b, content: `## Compatibility matters
Quest 3 and Quest 3S share some accessories, but not all. Facial interfaces and some fitted accessories can differ by model.

## Best first upgrades
1. Comfort strap
2. Lens protection/case
3. Controller grips
4. Charging solution

## How to check
Use the compatibility badge on each product page and confirm your exact model name before checkout.` },
  { slug:"how-to-clean-vr-facial-interface", title:"How to Clean a VR Facial Interface Safely", excerpt:"Simple hygiene steps to keep your headset fresh without damaging materials or lenses.", category:"VR Troubleshooting", date:"2026-04-28", image: img.c, content: `## What you'll need
A microfiber cloth, mild soap, water, and alcohol-free wipes (for non-lens surfaces as manufacturer allows).

## Steps
- Remove the facial interface if possible.
- Wipe with a slightly damp cloth and mild soap.
- Air dry completely before reattaching.
- Use a dry microfiber cloth for lenses only (no liquids on lenses).

## Avoid
Harsh chemicals, soaking electronics, and direct sunlight on lenses.` },
  { slug:"vr-setup-guide-small-room", title:"VR Gaming Setup Guide for Small Rooms", excerpt:"Tips for safe boundaries, cable management, and comfort in tight spaces.", category:"VR Gaming Setup Guides", date:"2026-04-20", image: img.d, content: `## Clear the play area
Move furniture and fragile objects. Set your guardian/boundary carefully.

## Manage cables
Use a cable route that stays behind you. A simple ceiling hook or cable tie can help for PCVR.

## Comfort & breaks
Use a breathable facial interface and take regular breaks. Adjust strap tension so weight sits on your forehead/ crown, not your cheeks.

## Lighting
Ensure enough light for tracking, but keep direct sunlight away from lenses.` },
];
export function getPostBySlug(slug:string){ return posts.find(p=>p.slug===slug) || null; }
