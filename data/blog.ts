export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  readTime: string;
  category: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  imageKey: string;
  content: string; // rich markdown / semantic HTML content
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-time-to-trek-in-nepal",
    title: "Best Time to Trek in Nepal: A Season-by-Season High-Altitude Guide",
    subtitle: "Navigating post-monsoon crystal skies, spring rhododendron blooms, and winter inversions",
    date: "October 12, 2026",
    author: {
      name: "Dawa Tenzing Sherpa",
      role: "Lead High-Altitude Expedition Leader",
    },
    readTime: "7 min read",
    category: "Trail Intelligence",
    excerpt:
      "Understanding the meteorological rhythm of the Himalayas is the single most important factor for summit success, clear mountain vistas, and comfortable trail temperatures.",
    seoTitle: "Best Time to Trek in Nepal 2026: Season & Weather Guide | Himal Yatra",
    seoDescription:
      "When is the best time to trek in Nepal? Complete season-by-season guide covering autumn (Sep–Nov), spring (Mar–May), winter conditions, and monsoon rain shadow treks.",
    imageKey: "best-time-to-trek-in-nepal:hero",
    content: `
### The Two Golden Trekking Windows

Nepal's trekking calendar is dictated by the South Asian monsoon. The high Himalayas experience two distinct, world-class trekking seasons: **Autumn (late September through late November)** and **Spring (March through May)**. Choosing between them depends on whether you prioritize crystal-clear panoramic visibility or warmer temperatures and blossoming alpine flora.

---

### 1. Autumn (Late September – Late November): The Sovereign Season

If your dream is crisp, razor-sharp views of 8,000-meter peaks set against deep cobalt skies, autumn is unrivaled.

- **Atmosphere & Visibility:** The monsoon winds wash the atmosphere free of dust and haze by late September, providing the year's greatest horizontal visibility.
- **Temperatures:** Days are pleasantly warm (15°C to 20°C at mid-elevations), while night temperatures dip moderately below freezing (-5°C to -10°C) above 4,000 meters.
- **Trail Vibe:** This is the most popular time on the trail. Namche Bazaar and the Annapurna Circuit buzz with international mountaineers and trekkers.

> **Lead Guide Insight:** *"October is when you see the true majesty of the Khumbu. Everest stands black and granite-clear against the blue, and prayer flags snap in the crisp autumn jetstream."* — Dawa Sherpa

---

### 2. Spring (March – May): Wild Rhododendrons & High Passes

As the winter freeze thaws, spring breathes vibrant life into the lower valleys while high passes become accessible with longer daylight hours.

- **Flora & Wildlife:** Whole hillsides between 2,000 and 3,200 meters ignite in vivid hues of scarlet, pink, and white rhododendrons (Nepal's national flower, *Lali Gurans*).
- **Temperatures:** Noticeably milder than autumn. Higher humidity means mornings are crisp and clear, with occasional afternoon clouds drifting in.
- **Everest Climbing Season:** April and May bring climbing expeditions to Everest Base Camp. The icefall is alive with expedition tents, creating a thrilling mountaineering atmosphere.

---

### 3. The Monsoon Alternative: Upper Mustang & Dolpo (June – August)

While the southern slopes receive heavy monsoon rainfall, regions situated north of the main Himalayan barrier lie in the **rain shadow**.
- **Upper Mustang** and **Upper Dolpo** remain bone-dry, with ochre canyons, blue skies, and blooming barley fields.
- Avoid low-altitude leech-prone areas and head straight into the high trans-Himalayan Tibetan plateau.
    `,
  },
  {
    slug: "altitude-sickness-prevention-guide",
    title: "Altitude Sickness (AMS) Prevention: Acclimatization Science on the Trail",
    subtitle: "How to read your body's signals, pulse oximetry, and the 'climb high, sleep low' rule",
    date: "November 4, 2026",
    author: {
      name: "Dr. Sonam Norbu",
      role: "High-Altitude Medical Consultant & Expedition Medic",
    },
    readTime: "9 min read",
    category: "Medical & Safety",
    excerpt:
      "Acute Mountain Sickness is completely manageable when approached with scientific pacing, adequate hydration, and active listening. Here is our field-tested protocol.",
    seoTitle: "Preventing Altitude Sickness (AMS) in Nepal: Medical Guide | Himal Yatra",
    seoDescription:
      "Expert guide to preventing and managing Acute Mountain Sickness (AMS), HAPE, and HACE during high-altitude trekking in Nepal. Pacing, Diamox, and pulse-ox protocols.",
    imageKey: "altitude-sickness-prevention-guide:hero",
    content: `
### Understanding the Physics of Thin Air

At sea level, the effective atmospheric oxygen concentration is roughly 21%, with atmospheric pressure supporting full hemoglobin saturation. As you ascend toward Everest Base Camp (5,364 m), the fraction of oxygen in the air remains 21%, but the barometric pressure drops by nearly 50%. With every breath, you take in half as many oxygen molecules.

Your body is extraordinary at adapting, provided you grant it the biological time to manufacture more red blood cells and deepen ventilation.

---

### The Golden Rule: 'Bistarai, Bistarai' (Slowly, Slowly)

The most common mistake ambitious trekkers make is walking at their normal sea-level pace. In the Himalayas, speed is the enemy of acclimatization.

1. **Keep Your Heart Rate in Zone 2:** You should always be able to hold a full conversational sentence without gasping for air.
2. **Climb High, Sleep Low:** On acclimatization days (such as Namche Bazaar at 3,440 m or Manang at 3,540 m), hike 400 to 600 meters higher during the afternoon, stay for an hour to stimulate erythropoietin (EPO) production, and descend back down to sleep.
3. **Drink 4 to 5 Liters of Fluids Daily:** The air above 3,500 meters is arid. High respiratory rates mean you exhale significant moisture. Supplement with hot lemon ginger tea, garlic soup, and electrolyte rehydration salts.

---

### Recognizing Symptoms: Mild AMS vs. Danger Signs

| Stage | Symptoms | Immediate Action Required |
| :--- | :--- | :--- |
| **Mild AMS** | Dull headache, mild loss of appetite, restless sleep | Rest, hydrate, do not ascend further until 100% resolved |
| **Moderate AMS** | Severe throbbing headache, nausea, persistent fatigue | Administer Diamox/Ibuprofen, prepare descent if not improving |
| **Severe (HAPE / HACE)** | Ataxia (loss of coordination), blue lips, persistent cough, confusion | **IMMEDIATE DESCENT (at least 500–1,000 m)**, supplemental oxygen, emergency evac |

---

### Our Guide Protocol at Himal Yatra
Every Himal Yatra lead guide carries medical-grade pulse oximeters and monitors resting heart rate and SaO2 twice daily (morning and evening). We log these values in our expedition health log. If a trekker's saturation drops abnormally or symptoms present, our strict safety protocol takes precedence over itinerary milestones.
    `,
  },
  {
    slug: "everest-base-camp-packing-list",
    title: "The Ultimate Everest Base Camp Packing Checklist: Tested to -20°C",
    subtitle: "A technical layering breakdown so you carry only what you need and stay warm",
    date: "December 1, 2026",
    author: {
      name: "Maya Sherpa",
      role: "Senior Gear Specialist & Everest Summiteer",
    },
    readTime: "8 min read",
    category: "Gear & Preparation",
    excerpt:
      "There is no bad weather in the Himalayas, only inadequate gear. Master the three-layer system to keep your pack light and your nights warm.",
    seoTitle: "Everest Base Camp Packing List (2026): What to Pack | Himal Yatra",
    seoDescription:
      "Comprehensive, expert-verified packing list for the Everest Base Camp Trek. 3-layer clothing system, recommended boots, sleeping bag ratings, and medical kit.",
    imageKey: "everest-base-camp-packing-list:hero",
    content: `
### The Philosophy of Himalayan Layering

When packing for the Khumbu Valley, remember that you will experience temperatures ranging from +22°C in the sun-drenched pine valleys of Phakding to -18°C before dawn at Gorak Shep and Kala Patthar. 

You do not need a massive wardrobe; you need a versatile, modular **three-layer system**.

---

### 1. Base Layer (Moisture Regulation)
- **Material:** 100% Merino wool (200 g/m²) or high-performance synthetic capilene. *Never cotton.*
- **Items:** 2 long-sleeve zip-neck tops, 2 long johns. Merino wool naturally resists bacterial odor, allowing you to wear one pair for multiple days without washing.

### 2. Mid Layer (Thermal Insulation)
- **Material:** High-loft grid fleece or Polartec Power Stretch.
- **Items:** 1 mid-weight fleece pullover, 1 lightweight active synthetic jacket (e.g. PrimaLoft or Coreloft).

### 3. Outer Layer (Environmental Defense)
- **800-Fill Down Jacket:** A baffled, box-wall down jacket with an insulated hood rated to -20°C. This is your personal sanctuary during freezing lodge evenings and Kala Patthar sunrise.
- **Hard Shell Jacket & Pants:** Breathable 3-layer Gore-Tex Pro shell with storm hood and pit zips to deflect high-altitude winds and snowfall.

---

### Footwear: Your Foundation

1. **Trekking Boots:** Broken-in high-cut waterproof boots with Vibram soles. Ensure at least a thumb's width of space in front of your toes to prevent black toenails on steep descents.
2. **Merino Mountaineering Socks:** 4 pairs of heavy cushioned socks + 2 pairs of lightweight liner socks.
3. **Lodge Shoes:** Lightweight down booties or slip-on sandals for evening teahouse relaxation.

---

### Luggage Weight Limits
When flying into Lukla, the strict airline baggage allowance is **15 kg (33 lbs) total** (typically 10 kg in your porter duffel and 5 kg in your personal daypack). Our custom Himal Yatra expedition duffel bag is provided free of charge on arrival in Kathmandu.
    `,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
