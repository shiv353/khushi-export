export type Product = {
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    name: "Whole Spices",
    category: "Whole Spices",
    description:
      "Premium whole and ground spices, carefully sourced for rich flavour, vibrant colour, and consistent quality.",
    image: "/images/whole%20spices.avif",
    alt: "An assortment of whole Indian spices",
  },
  {
    name: "Grains",
    category: "Grains",
    description:
      "Quality grains selected for purity, freshness, and nutritional value, ideal for food manufacturers and bulk buyers.",
    image: "/images/grains.avif",
    alt: "Assorted grains",
  },
  {
    name: "Pulses",
    category: "Pulses",
    description:
      "Carefully selected pulses rich in protein and natural goodness, offering consistent quality for everyday cooking and food processing.",
    image: "/images/pulses.avif",
    alt: "Assorted pulses",
  },
  {
    name: "Ground Spices",
    category: "Ground Spices",
    description:
      "Ground spices and guar gum powder for culinary and industrial applications.",
    image: "/images/ground%20spices.avif",
    alt: "An assortment of ground Indian spices",
  },
  {
    name: "Flour",
    category: "Flour",
    description:
      "Quality wheat, millet and pulse flours selected for consistent texture and dependable supply.",
    image: "/images/grains.avif",
    alt: "Assorted Indian flour and grain ingredients",
  },
];

export const productCategories = [
  "All products",
  "Whole Spices",
  "Pulses",
  "Grains",
  "Ground Spices",
  "Flour",
];

export const catalogProducts: Product[] = [
  { name: "Turmeric (Whole)", category: "Whole Spices", description: "Golden turmeric selected for its vibrant colour, warm aroma and dependable quality.", image: "/images/turmeric.jpg", alt: "Golden turmeric roots and powder" },
  { name: "Red Chilli", category: "Whole Spices", description: "Dried red chillies with bold colour and a distinctive, balanced heat.", image: "/images/chilli.jpg", alt: "Dried red Indian chillies" },
  { name: "Black Pepper", category: "Whole Spices", description: "Aromatic peppercorns with a sharp, warming flavour for global food markets.", image: "/images/pepper.jpg", alt: "Black peppercorns" },
  { name: "Green Cardamom", category: "Whole Spices", description: "Fragrant green pods prized for their sweet, complex aroma.", image: "/images/cardamom.jpg", alt: "Green cardamom pods" },
  { name: "Cumin", category: "Whole Spices", description: "Earthy, aromatic cumin seeds, carefully sourced for consistent character.", image: "/images/cumin.jpg", alt: "Cumin seeds in a rustic bowl" },
  { name: "Coriander", category: "Whole Spices", description: "Warm, citrusy coriander seeds suitable for whole spice and grinding use.", image: "/images/coriander.jpg", alt: "Coriander seeds" },
  { name: "Fennel", category: "Whole Spices", description: "Sweetly aromatic fennel seeds selected for freshness and clean flavour.", image: "/images/fennel.jpg", alt: "Fennel seeds" },
  { name: "Cloves", category: "Whole Spices", description: "Rich, intensely aromatic cloves for spice blends and food preparations.", image: "/images/cloves.jpg", alt: "Whole cloves" },
  { name: "Cinnamon", category: "Whole Spices", description: "Warm, sweet cinnamon with a familiar fragrance for diverse applications.", image: "/images/cinnamon.avif", alt: "Cinnamon sticks" },
  { name: "Fenugreek", category: "Whole Spices", description: "Aromatic fenugreek seeds valued for their warm, earthy flavour in culinary applications.", image: "/images/Fenugreek.webp", alt: "Fenugreek seeds" },
  { name: "Black Mustard", category: "Whole Spices", description: "Sharp, pungent black mustard seeds for seasoning, pickling and spice blends.", image: "/images/Black%20Mustard.avif", alt: "Black mustard seeds" },
  { name: "Yellow Mustard", category: "Whole Spices", description: "Mild yellow mustard seeds suitable for condiments, pickles and food processing.", image: "/images/Yellow%20Mustard.jpg", alt: "Yellow mustard seeds" },
  { name: "Ajwain", category: "Whole Spices", description: "Aromatic ajwain seeds with a strong, thyme-like flavour for culinary and spice-blend applications.", image: "/images/Ajwain.webp", alt: "Ajwain spice seeds" },
  { name: "Nigella (Kalonji)", category: "Whole Spices", description: "Black nigella seeds, commonly known as kalonji, selected for their distinctive aroma and flavour.", image: "/images/Nigella.avif", alt: "Nigella or kalonji seeds" },
  { name: "Bay Leaves", category: "Whole Spices", description: "Dried bay leaves with a warm, fragrant aroma for cooking and food processing.", image: "/images/Bay%20leaves.webp", alt: "Dried bay leaves" },
  { name: "White Sesame", category: "Whole Spices", description: "Clean white sesame seeds suitable for confectionery, bakery and culinary applications.", image: "/images/White%20Sesame.avif", alt: "White sesame seeds" },
  { name: "Black Sesame", category: "Whole Spices", description: "Premium black sesame seeds selected for flavour, appearance and versatile food applications.", image: "/images/Black%20Sesame.webp", alt: "Black sesame seeds" },
  { name: "Dill", category: "Whole Spices", description: "Dill seeds with a fresh, aromatic character for seasoning and spice processing.", image: "/images/Dill.webp", alt: "Dill seeds" },
  { name: "Star Anise", category: "Whole Spices", description: "Distinctive star-shaped star anise pods with a sweet, licorice-like aroma.", image: "/images/Star%20Anise.avif", alt: "Star anise pods" },
  { name: "Nutmeg", category: "Whole Spices", description: "Warm and aromatic whole nutmeg selected for culinary, spice and processing use.", image: "/images/Nutmeg.webp", alt: "Whole nutmeg spice" },
  { name: "Chickpeas", category: "Pulses", description: "Nutritious chickpeas selected for consistent size, quality and dependable bulk supply.", image: "/images/Chickpeas.avif", alt: "Chickpeas" },
  { name: "Rajma (Kidney Beans)", category: "Pulses", description: "Kidney beans selected for consistent size, clean appearance and dependable bulk supply.", image: "/images/rajma.avif", alt: "Rajma or kidney beans" },
  { name: "Pigeon Peas (Toor Dal / Arhar Dal)", category: "Pulses", description: "Pigeon peas for traditional cooking and food processing, sourced with consistent quality.", image: "/images/Toor%20Dal.webp", alt: "Pigeon peas or toor dal" },
  { name: "Red Lentils (Masoor Dal)", category: "Pulses", description: "Red lentils selected for clean appearance, cooking quality and reliable supply.", image: "/images/Masoor%20Dal.jpg", alt: "Red lentils or masoor dal" },
  { name: "Green Gram (Moong Dal)", category: "Pulses", description: "Green gram pulses valued for freshness, nutrition and versatile culinary use.", image: "/images/Moong%20Dal.jpg", alt: "Green gram or moong dal" },
  { name: "Black Gram (Urad Dal)", category: "Pulses", description: "Black gram pulses with consistent quality for traditional foods and food processing.", image: "/images/Urad%20Dal.webp", alt: "Black gram or urad dal" },
  { name: "Basmati Rice", category: "Grains", description: "Long-grain aromatic basmati rice with consistent cooking quality for domestic and global markets.", image: "/images/Basmati%20Rice.avif", alt: "Basmati rice" },
  { name: "Non-Basmati Rice", category: "Grains", description: "Quality non-basmati rice varieties selected for dependable supply and versatile use.", image: "/images/Non-Basmati%20Rice.jpeg", alt: "Non-basmati rice" },
  { name: "Wheat", category: "Grains", description: "Quality wheat grains sourced for milling, food production and bulk trade requirements.", image: "/images/Wheat.webp", alt: "Wheat grain" },
  { name: "Maize (Corn)", category: "Grains", description: "Clean maize kernels selected for feed, food processing and international trade.", image: "/images/Corn.jpeg", alt: "Maize corn grain" },
  { name: "Pearl Millet (Bajra)", category: "Grains", description: "Nutritious pearl millet supplied with consistent quality for food and processing needs.", image: "/images/Bajra.webp", alt: "Pearl millet or bajra" },
  { name: "Sorghum (Jowar)", category: "Grains", description: "Sorghum grains suitable for food products, milling and dependable bulk supply.", image: "/images/Jowar.webp", alt: "Sorghum or jowar" },
  { name: "Finger Millet (Ragi)", category: "Grains", description: "Nutritious finger millet grains for traditional foods and value-added processing.", image: "/images/Ragi.jpeg", alt: "Finger millet or ragi" },
  { name: "Guar Gum Powder", category: "Ground Spices", description: "A plant-based thickener for food and industrial applications. Contact us to discuss specifications and availability.", image: "/images/Guar%20gum%20powder.jpeg", alt: "Bowl of fine guar gum powder" },
  { name: "Chilli Powder", category: "Ground Spices", description: "Finely ground chilli with bold colour and a balanced heat for food preparations.", image: "/images/chilli%20powder.avif", alt: "Red chilli powder" },
  { name: "Coriander Powder", category: "Ground Spices", description: "Ground coriander with a warm, citrusy aroma for cooking and spice blends.", image: "/images/coriander%20powder.jpeg", alt: "Ground coriander powder" },
  { name: "Turmeric Powder", category: "Ground Spices", description: "Golden turmeric powder valued for its vibrant colour, warm aroma and dependable quality.", image: "/images/turmeric%20powder.avif", alt: "Golden turmeric powder" },
  { name: "Cumin Powder", category: "Ground Spices", description: "Finely ground cumin powder with a warm, earthy aroma for cooking and spice blends.", image: "/images/Cumin%20Powder.webp", alt: "Cumin powder" },
  { name: "Moringa Powder", category: "Ground Spices", description: "Green moringa leaf powder selected for nutritional food and ingredient applications.", image: "/images/Moringa%20Powder.jpeg", alt: "Moringa powder" },
  { name: "Psyllium Husk", category: "Ground Spices", description: "Clean psyllium husk supplied for food, dietary and industrial applications.", image: "/images/Psyllium%20Husk.webp", alt: "Psyllium husk" },
  { name: "Whole Wheat Flour", category: "Flour", description: "Whole wheat flour milled for consistent texture, natural nutrition and versatile food use.", image: "/images/Whole%20Wheat%20Flour.webp", alt: "Whole wheat flour" },
  { name: "Millet Flour", category: "Flour", description: "Nutritious millet flour suitable for traditional foods, baking and food processing.", image: "/images/Millet%20Flour.jpeg", alt: "Millet flour" },
  { name: "Bajra Flour", category: "Flour", description: "Pearl millet flour selected for fine texture and dependable bulk supply.", image: "/images/Bajra%20Flour.jpeg", alt: "Bajra flour" },
  { name: "Ragi Flour", category: "Flour", description: "Finger millet flour supplied for nutritious foods and versatile culinary applications.", image: "/images/Ragi%20Flour.jpeg", alt: "Ragi flour" },
  { name: "Jowar Flour", category: "Flour", description: "Sorghum flour milled for consistent quality and traditional and modern food preparations.", image: "/images/Jowar%20Flour.jpeg", alt: "Jowar flour" },
  { name: "Chickpea Flour (Besan)", category: "Flour", description: "Chickpea flour, commonly known as besan, selected for cooking and food-processing applications.", image: "/images/Chickpea%20Flour%20(Besan).jpeg", alt: "Chickpea flour or besan" },
  { name: "Corn Flour", category: "Flour", description: "Fine corn flour suitable for baking, cooking, thickening and industrial food use.", image: "/images/Corn%20Flour.jpeg", alt: "Corn flour" },
];
