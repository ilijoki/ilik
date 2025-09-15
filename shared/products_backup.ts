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
      "Lunar was inspired by the ancient Ethiopian legend of Kaldi, the goat herder who discovered coffee. Like the moon's gentle influence on the tides, this coffee provides a smooth, enlightening experience that awakens your senses without overwhelming them. The story of Lunar begins in the birthplace of coffee itself, in the ancient kingdom of Kaffa. Our direct-trade partnership with the Yirgacheffe Coffee Farmers Cooperative Union ensures that the farmers receive fair compensation for their exceptional work. Each bag of Lunar supports sustainable farming practices and helps preserve the genetic diversity of Ethiopia's wild coffee forests.",
    processingMethod: "Natural",
    altitude: "1,000-1,200m",
    harvest: "May - September",
    varietals: ["Ethiopian Heirloom"],
    intensity: 4,
    acidity: 9,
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
      "This is the coffee that defined our roastery. After countless experiments and taste tests, 'The One' emerged as the perfect everyday coffee - approachable yet sophisticated, familiar yet exciting. It's the coffee we'd choose if we could only have one for the rest of our lives. The creation story began in our founder's kitchen in 2015, where over 200 different blend combinations were tested. The breakthrough came when we discovered that a 60/40 ratio of Brazilian to Guatemalan beans created the perfect harmony we were seeking.",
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
      "Artem features top-grade Kenyan AA beans from Mount Kenya's fertile volcanic soil at 1,700-2,000m elevation. These prized SL28 and SL34 varietals undergo traditional fully washed processing with double fermentation, enhancing brightness and clarity. Our light roast preserves the coffee's natural acidity and complex aromatics. The cup bursts with intense black currant and red wine characteristics, followed by tropical fruit notes and grapefruit brightness. Clean, crisp finish that exemplifies Kenya's legendary coffee character., sourced exclusively from the renowned Nyeri County where some of the world's most exceptional coffees are grown. Cultivated at elevations between 1,700-2,000 meters on the fertile slopes of Mount Kenya, these AA grade beans represent the pinnacle of Kenyan coffee quality. The volcanic red soil, rich in phosphoric acid, combined with the equatorial location and high altitude, creates ideal conditions for developing the complex flavor compounds that make Kenyan coffee legendary. Our beans come from small-holder farmers who are members of local cooperatives, ensuring fair compensation and sustainable farming practices. The SL28 and SL34 varietals, developed specifically for Kenyan conditions, produce beans with exceptional cup quality and distinctive wine-like characteristics. The fully washed processing method involves a double fermentation process that enhances the coffee's brightness and clarity. After hand-picking, the cherries undergo pulping, fermentation for 12-24 hours, washing, and then sun-drying on raised beds for 10-14 days. Our light roast profile is carefully calibrated to preserve the coffee's natural acidity and complex flavor compounds while developing just enough sweetness to balance the brightness. The result is an extraordinary cup that showcases the terroir of Kenya in all its glory - intense black currant notes that immediately capture attention, followed by wine-like acidity that's both bold and refined, tropical fruit complexity that adds layers of interest, and a remarkably clean finish that leaves you craving the next sip.",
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
      "Named after the Greek goddess Artemis, protector of nature, Artem celebrates the natural beauty of coffee in its purest form. These beans are grown at 1,800 meters above sea level in Kenya's Nyeri region, where volcanic soil and perfect climate conditions create exceptional coffee. Our partnership with the Tekangu Coffee Farmers Cooperative Society began in 2019, and we've worked closely with them to improve processing techniques and ensure fair prices. The farmers, many of whom are women, take immense pride in their craft, hand-picking only the ripest cherries and maintaining traditional fermentation methods that enhance the coffee's distinctive character.",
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
      "Naiss originates from Honduras' prestigious Marcala region at 1,350-1,500m elevation in La Paz and Intibucá departments. These family-owned farms grow Bourbon, Catuai, and Pacas varietals using traditional methods passed down through generations. The unique honey processing removes the cherry skin but leaves the mucilage intact during drying, creating enhanced sweetness and body. Our medium roast balances the coffee's natural characteristics while developing rich caramelization. The cup opens with brown sugar sweetness and rich cocoa, followed by red apple brightness, cinnamon spice, honey notes, and almond finish. Medium-full body with excellent depth and complexity., sourced from the prestigious Marcala region where altitude, climate, and traditional farming methods converge to create extraordinary beans. Grown at elevations between 1,350-1,500 meters in the departments of La Paz and Intibucá, these strictly high grown (SHG) beans benefit from the region's unique microclimate characterized by consistent rainfall, cool nights, and warm days. The farms we partner with are primarily family-owned operations that have been cultivating coffee for three to four generations, passing down traditional knowledge while embracing sustainable practices. Our beans come from a careful selection of Bourbon, Catuai, and Pacas varietals, each contributing unique characteristics to the final cup. The honey processing method used for Naiss creates a perfect bridge between washed and natural coffees - the cherries are pulped to remove the skin but dried with the mucilage intact, resulting in enhanced sweetness and body while maintaining clarity of flavor. Our medium roast profile is meticulously developed to highlight the coffee's natural balance, reaching an optimal temperature that caramelizes the sugars while preserving the origin's distinctive characteristics. The roasting process involves a careful temperature progression that ensures even development, creating a cup with remarkable depth and complexity. Brown sugar sweetness immediately greets the palate, followed by rich cocoa notes that provide warmth and comfort. The mid-palate reveals bright red apple acidity that adds vibrancy without overwhelming the smooth body, while subtle cinnamon spice notes emerge in the finish, creating a warming sensation that lingers pleasantly.",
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
      "Naiss emerged from our desire to honor traditional coffee culture while embracing innovation. Sourced from family-owned farms in Honduras' Marcala region, these beans represent generations of coffee farming expertise combined with our modern roasting philosophy. The name 'Naiss' comes from the French word 'naissance,' meaning birth or beginning, symbolizing the renaissance of Honduran coffee quality. Our direct relationship with the Marcala Coffee Producers Association ensures that farmers receive premium prices for their exceptional work, supporting community development and sustainable farming practices.",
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
    description: "Ground coffee, medium roast",

    image:
      "https://cdn.builder.io/api/v1/image/assets%2Ff64bc40f1c4d4850abb9819ffbf243a8%2F89720bf310f543769d0857054414880c",
    fullDescription:
      "HAYB - Ethiopia Bule Hora Filter coffee beans - 100% Arabica. A species of coffee tree, found in over 140 varieties, accounting for two-thirds of global coffee production. Compared to Robusta, it contains less caffeine and has twice the sugar concentration, which translates into its flavor.",
    detailedDescription:
      "Krishna features the legendary Monsoon Malabar processing from India's Western Ghats at 1,000-1,600m elevation. Kent and S795 varietals are exposed to humid monsoon winds for 12-16 weeks in special warehouses, causing beans to swell and develop their signature pale golden color. This ancient process, discovered in the 16th century during sea voyages, creates unique low-acidity beans with distinctive character. Our medium roast preserves the monsoon characteristics while developing rich complexity. The cup delivers deep earthy notes and dark chocolate richness, followed by cardamom spice, smoky finish, and hints of leather and tobacco. Full body with exceptional depth and ancient tradition in every sip. that originated in colonial India. Sourced from the Western Ghats of Karnataka and Kerala, at elevations between 1,000-1,600 meters, these beans undergo a transformation that's both ancient and extraordinary. The process begins with carefully selected Arabica beans, primarily Kent and S795 varietals that were developed specifically for Indian growing conditions. During the monsoon season (June to September), the green beans are stored in special warehouses where they're exposed to the humid monsoon winds for 12-16 weeks. This exposure causes the beans to swell, lose acidity, and develop their characteristic pale golden color and distinctive flavor profile. The monsoon processing was accidentally discovered in the 16th century when coffee shipped from India to Europe would arrive transformed by the long sea voyage and humid conditions. Today, this process is carefully controlled and monitored to ensure consistency and quality. Our medium roast brings out the full character of these unique beans while preserving their distinctive monsoon characteristics. The result is a coffee unlike any other - deeply earthy with rich, complex undertones that speak to centuries of tradition. The cup begins with pronounced earthy notes that ground you in the present moment, followed by waves of dark chocolate that provide richness and depth. Exotic cardamom spice notes dance on the mid-palate, a nod to India's spice heritage, while a distinctive smoky finish creates a satisfying conclusion that lingers long after the last sip. The body is full and syrupy, with low acidity that makes this coffee incredibly smooth and approachable.",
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
      "Named after the Hindu deity associated with wisdom and protection, Krishna coffee embodies the spiritual connection between farmer, roaster, and coffee lover. The unique monsoon processing method, where beans are exposed to monsoon winds, creates a distinctive flavor that has been cherished for centuries. Our partnership with cooperatives in the Chikmagalur and Coorg regions supports traditional farming communities while preserving this ancient processing technique. The farmers we work with view coffee cultivation as a spiritual practice, tending to their plants with the same devotion they bring to their daily prayers.",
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
