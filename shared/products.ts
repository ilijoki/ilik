export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  fullDescription: string;
  detailedDescription: string;
  origin: string;
  roastLevel: string;
  tastingNotes: string[];
  brewingTips: string;
  story: string;
  processingMethod: string;
  altitude: string;
  harvest: string;
  varietals: string[];
  intensity: number;
  acidity: number;
  body: number;
  sweetness: number;
}

export const products: Product[] = [
  {
    id: "kozmo",
    name: "Kozmo",
    description: "Ground coffee, medium roast",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F06c1a0a65f064b6ea8032bef9875a374",
    fullDescription:
      "Our signature Colombian medium roast delivers rich chocolate and caramel notes with a bright orange finish. Grown in Huila's volcanic highlands at 1,700-1,900m elevation, this premium coffee offers exceptional balance and complexity.",
    detailedDescription:
      "Kozmo comes from Colombia's prized Huila region, where volcanic soil and high altitude create ideal growing conditions. These Caturra and Castillo beans undergo careful washed processing with extended 48-hour fermentation, developing their distinctive flavor profile. Our medium roast highlights the coffee's natural sweetness while maintaining bright acidity. The cup opens with rich dark chocolate notes that evolve into caramel sweetness, finishing with orange zest and hazelnut undertones. Full-bodied with a smooth, lingering finish.",
    origin: "Colombian Highlands - Huila Region",
    roastLevel: "Medium",
    tastingNotes: [
      "Dark Chocolate",
      "Caramel",
      "Orange Zest",
      "Hazelnut",
      "Brown Sugar",
      "Vanilla",
    ],
    brewingTips:
      "Best brewed with a French press or pour-over method. Use 1:15 coffee-to-water ratio. Water temperature: 195-205°F. Brewing time: 4-6 minutes. For espresso: Use 1:2 ratio, 25-30 second extraction. Grind size: Medium for pour-over, fine for espresso.",
    story:
      "Named after the vast cosmos above, Kozmo represents our quest to reach for the stars in coffee excellence. This blend was discovered during our founder's journey through Colombian coffee farms, where the altitude and climate create beans that are truly out of this world. The story begins in 2018 when our founder, Maria Santos, was exploring the remote mountains of Huila. She met Don Carlos, a third-generation coffee farmer who had been experimenting with extended fermentation processes inspired by his grandfather's traditional methods. The result was a coffee so exceptional that it reminded Maria of stargazing - complex, beautiful, and infinite in its depth.",
    processingMethod: "Washed with 48-hour fermentation",
    altitude: "1,700-1,900m",
    harvest: "October - February",
    varietals: ["Caturra", "Castillo"],
    intensity: 7,
    acidity: 6,
    body: 8,
    sweetness: 8,
  },
  {
    id: "lunar",
    name: "Lunar",
    description: "Ground coffee, light roast",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F5fb790bfc5af4f7b87fe31edab940061",
    fullDescription:
      "IT'S OVERFLOWING Classic - IN THE BEGINNING THERE WAS A CLASSIC! This isn't just a pour-over – IT'S OVERFLOWING Classic is our first pour-over, a blend that made IT'S OVERFLOWING a true pour-over. And it continues to do so to this day.",
    detailedDescription:
      "This is what many people believe a perfect pour-over tastes like – a casual, Brazilian-inspired coffee with a touch of fruitier coffee. It's a proposition that practically says 'welcome to the world of specialty coffee' – and you'll be tempted to indulge in it, and then stay for a while! The OVERFLOWING series is all about simple things. The coffee doesn't require you to meticulously count clicks, it's delicious, and you can pour it into your drip coffee maker without any guilt – simply Effortless Specialty. Its superpowers are its mild flavor and low acidity. You can use it with all pour-over methods: throw it into your coffee machine—whether it's a Melitta or Moccamaster—and grab a Chemex, Aeropress, V60, French press, or whatever you fancy. It'll be delicious! Low acidity and delicate, chocolate sweetness – coffee. Simply very good coffee. Composition: Brazil Cerrado, Minas Gerais (natural), Specialty coffees with a fruity flavor profile.",
    origin: "Brazilian Cerrado - Minas Gerais",
    roastLevel: "Light",
    tastingNotes: [
      "Chocolate Sweetness",
      "Mild Flavor",
      "Low Acidity",
      "Fruity Profile",
      "Delicate",
      "Balanced",
    ],
    brewingTips:
      "Perfect for pour-over, V60, or Chemex brewing. Use 1:16 coffee-to-water ratio. Water temperature: 185-195°F. Brewing time: 3-4 minutes for optimal extraction. Grind size: Medium-fine. For best results, use a gooseneck kettle and bloom for 30 seconds before continuing the pour.",
    story:
      "This coffee represents the beginning of our pour-over journey. IT'S OVERFLOWING Classic was our first blend that truly captured what a perfect pour-over should taste like. Its Brazilian heritage brings comfort and familiarity, while its carefully balanced profile welcomes newcomers to the world of specialty coffee.",
    processingMethod: "Natural",
    altitude: "1,000-1,200m",
    harvest: "May - September",
    varietals: ["Bourbon", "Catuai"],
    intensity: 4,
    acidity: 3,
    body: 5,
    sweetness: 7,
  },
  {
    id: "the-one",
    name: "The One",
    description: "Ground coffee, medium roast",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F79ed364ba12f4c28b00dc5a567a1b951",
    fullDescription:
      "IT'S OVERFLOWING Flower - And here's a flower for you! Light, airy, and solid. IT'S OVERFLOWING Flower is our Ethiopia in a daily edition.",
    detailedDescription:
      "It never gets boring or ends; you'll always find it in our shop with the same floral-tea profile. A classy coffee, pure in flavor – but don't worry, you'll also find dancing citrus and sweet fruit in it! The OVERFLOWING series is all about simple things. The coffee doesn't require you to meticulously count the clicks; it'll be delicious, and you can pour it into your drip coffee maker without a guilty conscience—it's simply Effortless Specialty. Its superpowers are its affordability and accessibility. The coffee will be pleasant and consistent, so you can get used to its everyday flavor. A floral aroma with a bouquet better than many bouquets. Light, tea-like body, elegant taste and that scent, that scent! In the cup there is black tea, honey, citrus fruits and lots of flowers. Composition: Ethiopia Yirgacheffe (washed).",
    origin: "Ethiopian Highlands - Yirgacheffe Region",
    roastLevel: "Light",
    tastingNotes: [
      "Floral Aroma",
      "Black Tea",
      "Honey",
      "Citrus Fruits",
      "Flowers",
      "Tea-like Body",
    ],
    brewingTips:
      "Versatile brewing options - excellent with drip coffee makers, espresso machines, or cold brew. Use 1:15 ratio for hot brewing, 1:8 for cold brew. Water temperature: 195-205°F. Grind size: Medium for drip, fine for espresso, coarse for cold brew.",
    story:
      "IT'S OVERFLOWING Flower brings the elegance of Ethiopian coffee to your daily routine. This floral masterpiece represents our commitment to making exceptional Ethiopian coffee accessible and consistent, delivering the same beautiful tea-like profile day after day.",
    processingMethod: "Washed",
    altitude: "1,900-2,300m",
    harvest: "November - January",
    varietals: ["Ethiopian Heirloom"],
    intensity: 4,
    acidity: 8,
    body: 7,
    sweetness: 8,
  },
  {
    id: "artem",
    name: "Artem",
    description: "Ground coffee, light roast",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2Faadea1c7cecb44059abaa28d6d19c7da",
    fullDescription:
      "Premium Kenyan AA light roast from Nyeri County's volcanic slopes. This exceptional single-origin showcases Kenya's famous black currant and wine-like acidity through traditional double fermentation processing.",
    detailedDescription:
      "Artem features top-grade Kenyan AA beans from Mount Kenya's fertile volcanic soil at 1,700-2,000m elevation. These prized SL28 and SL34 varietals undergo traditional fully washed processing with double fermentation, enhancing brightness and clarity. Our light roast preserves the coffee's natural acidity and complex aromatics. The cup bursts with intense black currant and red wine characteristics, followed by tropical fruit notes and grapefruit brightness. Clean, crisp finish that exemplifies Kenya's legendary coffee character.",
    origin: "Kenyan AA - Nyeri County",
    roastLevel: "Light",
    tastingNotes: [
      "Black Currant",
      "Wine-like Acidity",
      "Tropical Fruits",
      "Clean Finish",
      "Red Wine",
      "Grapefruit",
    ],
    brewingTips:
      "Ideal for manual brewing methods like V60 or Kalita Wave. Use 1:17 coffee-to-water ratio. Water temperature: 190-200°F. Slow, circular pouring technique recommended. Bloom for 45 seconds, then continue with steady pours. Total brew time: 4-5 minutes.",
    story:
      "Named after the Greek goddess Artemis, protector of nature, Artem celebrates the natural beauty of coffee in its purest form. These beans are grown at 1,800 meters above sea level in Kenya's Nyeri region, where volcanic soil and perfect climate conditions create exceptional coffee. Our partnership with the Tekangu Coffee Farmers Cooperative Society began in 2019, and we've worked closely with them to improve processing techniques and ensure fair prices.",
    processingMethod: "Fully washed with double fermentation",
    altitude: "1,700-2,000m",
    harvest: "October - December",
    varietals: ["SL28", "SL34"],
    intensity: 6,
    acidity: 10,
    body: 6,
    sweetness: 6,
  },
  {
    id: "naiss",
    name: "Naiss",
    description: "Ground coffee, medium roast",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2Fb1042dd872784115b1ddc4bec01f8c75",
    fullDescription:
      "Honduran single-origin medium roast from the prestigious Marcala region. Honey processed for enhanced sweetness, this coffee delivers brown sugar, cocoa, and red apple flavors with remarkable balance.",
    detailedDescription:
      "Naiss originates from Honduras' prestigious Marcala region at 1,350-1,500m elevation in La Paz and Intibucá departments. These family-owned farms grow Bourbon, Catuai, and Pacas varietals using traditional methods passed down through generations. The unique honey processing removes the cherry skin but leaves the mucilage intact during drying, creating enhanced sweetness and body. Our medium roast balances the coffee's natural characteristics while developing rich caramelization. The cup opens with brown sugar sweetness and rich cocoa, followed by red apple brightness, cinnamon spice, honey notes, and almond finish. Medium-full body with excellent depth and complexity.",
    origin: "Honduran Single Origin - Marcala Region",
    roastLevel: "Medium",
    tastingNotes: [
      "Brown Sugar",
      "Cocoa",
      "Red Apple",
      "Cinnamon",
      "Honey",
      "Almond",
    ],
    brewingTips:
      "Excellent for espresso or traditional drip brewing. Use 1:15 ratio for drip, 1:2 for espresso. Water temperature: 200-205°F. Extraction time: 25-30 seconds for espresso. For drip brewing, use medium grind and 4-6 minute brew time.",
    story:
      "Naiss emerged from our desire to honor traditional coffee culture while embracing innovation. Sourced from family-owned farms in Honduras' Marcala region, these beans represent generations of coffee farming expertise combined with our modern roasting philosophy. The name 'Naiss' comes from the French word 'naissance,' meaning birth or beginning, symbolizing the renaissance of Honduran coffee quality.",
    processingMethod: "Honey processed",
    altitude: "1,350-1,500m",
    harvest: "December - March",
    varietals: ["Bourbon", "Catuai", "Pacas"],
    intensity: 7,
    acidity: 6,
    body: 8,
    sweetness: 9,
  },
  {
    id: "krishna",
    name: "Krishna",
    description: "Ground coffee, light roast",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F89720bf310f543769d0857054414880c",
    fullDescription:
      "HAYB - Ethiopia Bule Hora Filter coffee beans - 100% Arabica. A species of coffee tree, found in over 140 varieties, accounting for two-thirds of global coffee production. Compared to Robusta, it contains less caffeine and has twice the sugar concentration, which translates into its flavor.",
    detailedDescription:
      "The beans exhibit mild floral and fruity notes and a pleasant sweetness. 100% Arabica is a popular choice among those seeking a pleasant and delicate coffee without any noticeable bitterness. Specialty coffee beans from Ethiopia, roasted at the HAYB roastery in Warsaw. Light roast, ideal for filter coffee makers, drippers, Chemex, AeroPress, French Press, and other alternative brewing methods. The flavor features notes of forest fruits, port, and tropical fruit. Country of origin: Ethiopia, Region: Guji, Treatment method: Anaerobic Natural 96h, Variety: Heirloom, Location of crops: 1950 m above sea level, Cupping Score: 88/100 points.",
    origin: "Ethiopian Highlands - Guji Region",
    roastLevel: "Light",
    tastingNotes: [
      "Forest Fruits",
      "Port",
      "Tropical Fruit",
      "Floral Notes",
      "Pleasant Sweetness",
      "Mild",
    ],
    brewingTips:
      "Perfect for French press or Turkish coffee preparation. Use 1:14 coffee-to-water ratio. Water temperature: 195-205°F. Allow 4-5 minutes steeping time for full flavor development. Also excellent for cold brew - use 1:8 ratio and steep for 12-24 hours.",
    story:
      "HAYB - Ethiopia Bule Hora represents the pinnacle of Ethiopian coffee craftsmanship. These beans come from the Guji region, known for producing some of the world's most exceptional coffee. The anaerobic natural processing method creates unique flavor compounds that showcase the terroir of this remarkable growing region at 1950 meters above sea level.",
    processingMethod: "Anaerobic Natural 96h",
    altitude: "1,950m",
    harvest: "October - January",
    varietals: ["Ethiopian Heirloom"],
    intensity: 4,
    acidity: 7,
    body: 5,
    sweetness: 8,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getAllProducts(): Product[] {
  return products;
}
