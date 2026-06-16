const CONFIG = {
  campaign: {
    name: "Sazarice MOMOM2U",
    description: "Buy any participating Sazarice rice product in a single receipt and submit your entry at www.momom2u.com or via the official QR Code.",
    website: "www.momom2u.com",
  },
  categories: [
    {
      name: "Beras Wangi",
      note: "Premium fragrant rice",
      entries: [
        { size: "10kg", entries: 7, products: ["Golden Peonies", "Double Dragon", "Cap Roda AA", "Cap Anggur Ungu", "Cap Anggur Kuning", "Cap Cikui"] },
        { size: "5kg", entries: 3, products: ["Golden Peonies", "Double Dragon", "Cap Roda AA", "Cap Anggur Ungu", "Cap Anggur Kuning", "Cap Cikui"] },
      ],
    },
    {
      name: "Beras Istimewa",
      note: "Specialty rice",
      entries: [
        { size: "5kg", entries: 7, products: ["Kainat", "Pella Cream", "Mahkota", "Calrose", "Beras Pulut"] },
        { size: "2kg", entries: 3, products: ["Kainat", "Pella Cream", "Mahkota", "Calrose", "Beras Pulut"] },
        { size: "1kg", entries: 3, products: ["Kainat", "Pella Cream", "Mahkota", "Calrose", "Beras Pulut"] },
      ],
    },
    {
      name: "Beras Putih",
      note: "White rice",
      entries: [
        { size: "10kg", entries: 2, products: ["Rafflesia Super Tempatan", "Beras Sabah", "Cap Anggur Biru", "Super WR", "Cap Roda"] },
        { size: "5kg", entries: 1, products: ["Rafflesia Super Tempatan", "Beras Sabah", "Cap Anggur Biru", "Super WR", "Cap Roda"] },
      ],
    },
  ],
  rules: [
    "Buy any participating Sazarice rice product in a single receipt.",
    "Submit your entry at www.momom2u.com or scan the official QR Code.",
    "1 entry = 1 serial number.",
    "Entries from multiple products are added together.",
    "More entries increase your chance of winning.",
  ],
  examples: [
    "Double Dragon 10kg = 7 entries = 7 serial numbers.",
    "Cap Anggur Biru 5kg = 1 entry = 1 serial number.",
    "Double Dragon 10kg + Cap Anggur Biru 5kg = 8 entries = 8 serial numbers.",
  ],
  contactMsg: "Sorry, that information is not available in the campaign rules. Please contact Sazarice customer service for further assistance.",
};
