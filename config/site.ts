export const siteConfig = {
  name: "Himal Yatra",
  legalName: "Himal Yatra Expeditions Pvt. Ltd.",
  tagline: "Walk slowly. Arrive changed.",
  description:
    "Award-level trekking, high-altitude expeditions, and transformative cultural tours across the Nepal Himalayas. Certified sherpa guides, ethical porter welfare, and low-impact sustainable journeys.",
  url: "https://himalyatra.com",
  ogImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
  contact: {
    email: "expeditions@himalyatra.com",
    phone: "+977 1 4700892",
    whatsapp: "+977 9801234567",
    whatsappLink: "https://wa.me/9779801234567?text=Namaste%20Himal%20Yatra!%20I%20would%20like%20to%20plan%20an%20expedition.",
    address: "Tridevi Marg, Thamel, Kathmandu 44600, Nepal",
    coordinates: {
      latitude: 27.7154,
      longitude: 85.3123,
    },
  },
  credentials: {
    tourismBoardLicense: "NTB-REG-2014/8942",
    taanMemberNo: "TAAN-M-1120",
    nmaReg: "NMA-EXP-440",
    safetyRecord: "100% helicopter evac & pulse-ox monitoring protocol",
  },
  social: {
    instagram: "https://instagram.com/himalyatra",
    youtube: "https://youtube.com/@himalyatra",
    facebook: "https://facebook.com/himalyatra",
  },
  offers: [
    "High-Altitude Himalayan Trekking",
    "Paced Day Hikes & Ridge Walks",
    "Sacred Valley & Heritage Tours",
    "Wildlife Safaris & Cloud Forests",
    "Custom Private Expeditions",
  ],
};

export type SiteConfig = typeof siteConfig;
