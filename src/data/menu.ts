import type { ImageMetadata } from 'astro';

import anjeerFigImg from '../assets/kulfi/anjeer-fig.jpg';
import chocoNutCrunchImg from '../assets/kulfi/choco-nut-crunch.jpg';
import dairyFarmMilkImg from '../assets/kulfi/dairy-farm-milk.jpg';
import freshMilkPouringImg from '../assets/kulfi/fresh-milk-pouring.jpg';
import heroAssortedImg from '../assets/kulfi/hero-assorted-kulfi.jpg';
import jamunKulfiImg from '../assets/kulfi/jamun-kulfi.jpg';
import kesarPistaImg from '../assets/kulfi/kesar-pista.jpg';
import mangoKesarImg from '../assets/kulfi/mango-kesar.jpg';
import mavaMalaiImg from '../assets/kulfi/mava-malai.jpg';
import pistaKesarStickImg from '../assets/kulfi/pista-kesar-stick.jpg';
import platterSpreadImg from '../assets/kulfi/platter-spread.jpg';
import punjabiStickImg from '../assets/kulfi/punjabi-stick.jpg';
import rajwadiDryfruitImg from '../assets/kulfi/rajwadi-dryfruit.jpg';
import rollCutKulfiImg from '../assets/kulfi/roll-cut-kulfi.jpg';
import roseGulkandImg from '../assets/kulfi/rose-gulkand.jpg';
import roseRollCutImg from '../assets/kulfi/rose-roll-cut.jpg';
import royalKesarDryfruitImg from '../assets/kulfi/royal-kesar-dryfruit.jpg';

export type KulfiCategory =
  | 'Matka Kulfi'
  | 'Roll Cut & Slices'
  | 'Punjabi Stick Kulfi'
  | 'Sugar-Free Range';

export interface KulfiItem {
  slug: string;
  name: string;
  category: KulfiCategory;
  tagline: string;
  description: string;
  ingredients: string[];
  packSizes: string[];
  servingNote: string;
  isSignature: boolean;
  isSugarFree: boolean;
  image: ImageMetadata;
  imageAlt: string;
}

export const BRAND_IMAGES = {
  heroAssorted: heroAssortedImg,
  platterSpread: platterSpreadImg,
  freshMilkPouring: freshMilkPouringImg,
  dairyFarmMilk: dairyFarmMilkImg,
} as const;

export const KULFI_CATEGORIES: KulfiCategory[] = [
  'Matka Kulfi',
  'Roll Cut & Slices',
  'Punjabi Stick Kulfi',
  'Sugar-Free Range',
];

export const KULFI_MENU: KulfiItem[] = [
  {
    slug: 'mava-malai-matka-kulfi',
    name: 'Mava Malai Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Slow-simmered buffalo milk reduced to dense, caramelized mava.',
    description:
      'Our original 1986 Surat counter recipe. Whole South Gujarat buffalo milk is simmered in wide kadhais until thickened naturally into rich mava, lightly spiced with green cardamom and set in unglazed clay matkas.',
    ingredients: ['Full-Cream Buffalo Milk', 'House Mava', 'Cane Sugar', 'Green Cardamom', 'Nutmeg'],
    packSizes: ['Single Matka (100g)', 'Family Pack (4 Matkas)', 'Bulk Catering Tray (25 Matkas)'],
    servingNote: 'Rest 2 minutes at room temperature before scooping for a creamy, dense bite.',
    isSignature: true,
    isSugarFree: false,
    image: mavaMalaiImg,
    imageAlt: 'Two creamy Mava Malai kulfis showing dense caramelized milk solids',
  },
  {
    slug: 'kesar-pista-matka-kulfi',
    name: 'Kesar Pista Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Warm-steeped Kashmiri saffron and roasted green pistachios in thick rabdi.',
    description:
      'Saffron strands are steeped in warm reduced milk so the golden aroma runs evenly through every spoonful, finished with crisp green pistachio slivers and crushed cardamom.',
    ingredients: ['Reduced Buffalo Milk', 'Kashmiri Saffron', 'Roasted Pistachios', 'Cardamom', 'Cane Sugar'],
    packSizes: ['Single Matka (100g)', 'Family Pack (4 Matkas)', 'Dry-Ice Box (6 Matkas)'],
    servingNote: 'Served chilled in clay kulhads topped with extra pistachio slivers.',
    isSignature: true,
    isSugarFree: false,
    image: kesarPistaImg,
    imageAlt: 'Two golden Kesar Pista kulfis topped with saffron strands and green pistachios on a yellow plate',
  },
  {
    slug: 'rajwadi-dryfruit-matka-kulfi',
    name: 'Rajwadi Dryfruit Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Saffron mava base generously packed with roasted almonds, cashews, and pistachios.',
    description:
      'Built for nut lovers, this saffron-infused mava batch folds whole roasted cashews, Mamra almonds, and salted pistachios into thick reduced milk before setting slowly inside fired terracotta pots.',
    ingredients: ['Slow-Reduced Milk', 'Kashmiri Saffron', 'Whole Cashews', 'Almonds', 'Pistachios'],
    packSizes: ['Single Matka (110g)', 'Celebration Pack (4 Matkas)', 'Wedding Box (12 Matkas)'],
    servingNote: 'Best eaten straight from the earthen pot while the roasted nuts remain crisp.',
    isSignature: true,
    isSugarFree: false,
    image: royalKesarDryfruitImg,
    imageAlt: 'Saffron Rajwadi Dryfruit kulfi garnished with whole cashews, almonds, pistachios, and saffron',
  },
  {
    slug: 'traditional-punjabi-stick-kulfi',
    name: 'Traditional Punjabi Stick Kulfi',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Firm, conical stick kulfi frozen slow in tin moulds without air whipping.',
    description:
      'Chilled in narrow conical tin moulds packed in crushed ice and rock salt, giving a clean snap and slow-melting dairy body scented with saffron and pistachios.',
    ingredients: ['Full-Cream Buffalo Milk', 'Steeped Saffron', 'Pistachios', 'Green Cardamom', 'Sugar'],
    packSizes: ['Single Stick (80g)', 'Family Box (6 Sticks)', 'Wholesale Crate (50 Sticks)'],
    servingNote: 'Unmoulded fresh at the counter onto a wooden stick for easy walk-away eating.',
    isSignature: false,
    isSugarFree: false,
    image: pistaKesarStickImg,
    imageAlt: 'Traditional conical Punjabi stick kulfi surrounded by whole pistachios and saffron strands',
  },
  {
    slug: 'classic-roll-cut-kulfi',
    name: 'Classic Roll Cut Kulfi',
    category: 'Roll Cut & Slices',
    tagline: 'Cylindrical malai rabdi log sliced into clean medallions at the counter.',
    description:
      'Frozen as a solid cylindrical roll of clotted malai and condensed rabdi, then hand-sliced to order into thick circular discs with a velvety, grain-free crumb.',
    ingredients: ['Condensed Milk Rabdi', 'Clotted Cream', 'Green Cardamom', 'Mild Saffron'],
    packSizes: ['Counter Plate (4 Slices)', 'Half Roll (250g)', 'Full Roll (500g)'],
    servingNote: 'Sliced with a warm brass-handled knife on ceramic plates for sharing.',
    isSignature: true,
    isSugarFree: false,
    image: rollCutKulfiImg,
    imageAlt: 'White Classic Roll Cut kulfi log beside freshly sliced round medallions',
  },
  {
    slug: 'sugar-free-malai-dryfruit-kulfi',
    name: 'Sugar-Free Malai & Dryfruit Kulfi',
    category: 'Sugar-Free Range',
    tagline: 'Zero added cane sugar—naturally sweet reduced milk rolled in toasted almonds.',
    description:
      'Formulated for diabetic-friendly and low-sugar diets without sacrificing real dairy texture. Slow-simmered buffalo milk carries natural lactose sweetness, balanced with roasted almond and cashew crunch.',
    ingredients: ['Full-Cream Buffalo Milk', 'Roasted Almonds', 'Chopped Cashews', 'Stevia Leaf Extract', 'Cardamom'],
    packSizes: ['Single Stick (80g)', 'Single Matka (100g)', 'Family Pack (6 Sticks)'],
    servingNote: 'Prepared in dedicated clean utensils with zero cane sugar, corn syrup, or jaggery.',
    isSignature: false,
    isSugarFree: true,
    image: rajwadiDryfruitImg,
    imageAlt: 'Two Sugar-Free Malai Dryfruit kulfis coated in chopped roasted almonds alongside whole almonds',
  },
  {
    slug: 'gulab-rose-roll-cut',
    name: 'Gulab Rose Roll Cut Kulfi',
    category: 'Roll Cut & Slices',
    tagline: 'Damask rose infusion folded into dense cream and sliced into chilled rounds.',
    description:
      'Sun-macerated rose petals and gentle gulkand notes blended into thick reduced milk, set in cylindrical rolls for clean counter slicing.',
    ingredients: ['Reduced Milk', 'Damask Rose Petal Infusion', 'Gulkand Essence', 'Cardamom'],
    packSizes: ['Counter Plate (4 Slices)', 'Half Roll (250g)', 'Full Roll (500g)'],
    servingNote: 'Clean floral finish after spicy Gujarati and Kathiyawadi dinners.',
    isSignature: false,
    isSugarFree: false,
    image: roseRollCutImg,
    imageAlt: 'Blush pink Gulab Rose Roll Cut kulfi cylinder beside three cut medallions',
  },
  {
    slug: 'afghani-anjeer-matka-kulfi',
    name: 'Afghani Anjeer Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Soaked sun-dried figs blended into caramelized mava milk.',
    description:
      'Tender dried figs are soaked in warm milk, stone-ground, and folded into our mava base so natural fig seeds add a gentle crunch throughout.',
    ingredients: ['Whole Buffalo Milk', 'Soaked Dried Figs', 'House Mava', 'Cardamom'],
    packSizes: ['Single Stick (80g)', 'Single Matka (100g)', 'Family Box (6 pcs)'],
    servingNote: 'Subtle natural caramel tone from whole figs with light added sugar.',
    isSignature: false,
    isSugarFree: false,
    image: anjeerFigImg,
    imageAlt: 'Two Afghani Anjeer fig kulfis plated beside whole sun-dried figs',
  },
  {
    slug: 'gir-kesar-mango-matka-kulfi',
    name: 'Gir Kesar Mango Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Ripe Saurashtra Kesar mango pulp churned into thick chilled cream.',
    description:
      'Made with real Gir Kesar mango pulp rather than essence, paired with whole roasted cashews for a bright, smooth seasonal batch.',
    ingredients: ['Gir Kesar Mango Pulp', 'Reduced Buffalo Milk', 'Roasted Cashews', 'Cane Sugar'],
    packSizes: ['Single Stick (80g)', 'Single Matka (100g)', 'Family Box (6 pcs)'],
    servingNote: 'Served chilled straight from the freezer box.',
    isSignature: false,
    isSugarFree: false,
    image: mangoKesarImg,
    imageAlt: 'Two bright orange Gir Kesar Mango kulfi sticks plated with cashews and saffron',
  },
  {
    slug: 'choco-almond-crunch-stick',
    name: 'Choco-Almond Crunch Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Milk mava core dipped in dark cocoa shell and rolled in roasted almonds.',
    description:
      'Dense malai kulfi dipped into tempered dark chocolate and immediately coated with hand-chopped roasted almonds and cashews.',
    ingredients: ['Milk Mava Base', 'Dark Cocoa Coating', 'Roasted Almonds', 'Cashews'],
    packSizes: ['Single Stick (85g)', 'Family Box (6 Sticks)', 'Party Pack (24 Sticks)'],
    servingNote: 'Firm crisp outer shell over a slow-melting dairy center.',
    isSignature: false,
    isSugarFree: false,
    image: chocoNutCrunchImg,
    imageAlt: 'Three chocolate and crushed-almond encrusted stick kulfis arranged cleanly',
  },
  {
    slug: 'punjabi-cocoa-kaju-stick',
    name: 'Punjabi Cocoa & Kaju Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Roasted cashews folded into a smooth Dutch-cocoa milk stick.',
    description:
      'A classic Surat kids-and-family favorite blending unsweetened cocoa powder with slow-reduced buffalo milk and whole cashew pieces.',
    ingredients: ['Full-Cream Milk', 'Dutch Cocoa', 'Roasted Cashews', 'Cane Sugar'],
    packSizes: ['Single Stick (80g)', 'Family Box (6 Sticks)'],
    servingNote: 'Smooth chocolate dairy flavor without heavy syrup.',
    isSignature: false,
    isSugarFree: false,
    image: punjabiStickImg,
    imageAlt: 'Two Punjabi Cocoa and Kaju kulfi sticks plated alongside cashews',
  },
  {
    slug: 'gulkand-badam-stick',
    name: 'Gulkand & Badam Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Sun-cooked rose preserve paired with crisp almond pieces.',
    description:
      'Traditional damask rose gulkand swirled into sweet mava cream and finished with crunchy toasted almonds.',
    ingredients: ['Reduced Milk', 'Rose Gulkand', 'Whole Almonds', 'Cardamom'],
    packSizes: ['Single Stick (80g)', 'Family Box (6 Sticks)'],
    servingNote: 'Cooling rose-petal finish suited for warm Surat evenings.',
    isSignature: false,
    isSugarFree: false,
    image: roseGulkandImg,
    imageAlt: 'Two pink Gulkand and Badam stick kulfis flanked by whole almonds',
  },
  {
    slug: 'desi-jamun-stick',
    name: 'Desi Jamun Fruit Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Tart purple jamun pulp balanced with light milk cream and black salt.',
    description:
      'Seeded local jamun fruit reduction folded into a light cream base with a subtle pinch of kala namak for a crisp, tart-sweet finish.',
    ingredients: ['Jamun Fruit Pulp', 'Light Milk Cream', 'Kala Namak', 'Cane Sugar'],
    packSizes: ['Single Stick (75g)', 'Family Box (6 Sticks)'],
    servingNote: 'Best enjoyed right out of the freezer for maximum tang.',
    isSignature: false,
    isSugarFree: false,
    image: jamunKulfiImg,
    imageAlt: 'Purple Desi Jamun fruit stick kulfi photographed against clean light backdrop',
  },
];
