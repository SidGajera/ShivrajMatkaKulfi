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
    tagline: 'Thick slow-cooked buffalo milk turned into creamy mava.',
    description:
      'Our original 1986 recipe. Fresh buffalo milk from our farm is boiled slowly in wide kadhais until it becomes thick mava, lightly flavored with green cardamom and set inside real clay matkas.',
    ingredients: ['Pure Buffalo Milk', 'Fresh House Mava', 'Sugar', 'Green Cardamom', 'Nutmeg'],
    packSizes: ['Single Matka (100g)', 'Family Pack (4 Matkas)', 'Party Tray (25 Matkas)'],
    servingNote: 'Let it sit outside for 2 minutes before eating so every spoon is soft and creamy.',
    isSignature: true,
    isSugarFree: false,
    image: mavaMalaiImg,
    imageAlt: 'Two creamy Mava Malai kulfis made from slow-cooked milk',
  },
  {
    slug: 'kesar-pista-matka-kulfi',
    name: 'Kesar Pista Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Real Kashmiri saffron and crunchy pistachios in thick rabdi.',
    description:
      'Saffron strands are soaked in warm milk so the color and natural smell spread evenly through the whole batch, topped with fresh pistachio pieces and cardamom.',
    ingredients: ['Thick Buffalo Milk', 'Kashmiri Saffron', 'Roasted Pistachios', 'Cardamom', 'Sugar'],
    packSizes: ['Single Matka (100g)', 'Family Pack (4 Matkas)', 'Travel Box (6 Matkas)'],
    servingNote: 'Served chilled in a clay matka with extra pistachio pieces on top.',
    isSignature: true,
    isSugarFree: false,
    image: kesarPistaImg,
    imageAlt: 'Two golden Kesar Pista kulfis topped with saffron strands and green pistachios on a yellow plate',
  },
  {
    slug: 'rajwadi-dryfruit-matka-kulfi',
    name: 'Rajwadi Dryfruit Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Rich saffron kulfi loaded with roasted almonds, cashews, and pistachios.',
    description:
      'Made for dryfruit lovers. Whole roasted cashews, almonds, and pistachios are mixed straight into thick saffron milk and set slowly inside clay pots.',
    ingredients: ['Slow-Cooked Milk', 'Kashmiri Saffron', 'Whole Cashews', 'Almonds', 'Pistachios'],
    packSizes: ['Single Matka (110g)', 'Family Pack (4 Matkas)', 'Gift Box (12 Matkas)'],
    servingNote: 'Eat straight from the clay pot while the roasted nuts stay crunchy.',
    isSignature: true,
    isSugarFree: false,
    image: royalKesarDryfruitImg,
    imageAlt: 'Saffron Rajwadi Dryfruit kulfi garnished with whole cashews, almonds, pistachios, and saffron',
  },
  {
    slug: 'traditional-punjabi-stick-kulfi',
    name: 'Traditional Punjabi Stick Kulfi',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Firm, classic stick kulfi frozen the slow ice-and-salt way.',
    description:
      'Set in traditional cone-shaped moulds packed with ice and salt. Gives a solid, creamy bite with real saffron and green pistachios without any airy fluff.',
    ingredients: ['Pure Buffalo Milk', 'Soaked Saffron', 'Pistachios', 'Cardamom', 'Sugar'],
    packSizes: ['Single Stick (80g)', 'Family Box (6 Sticks)', 'Bulk Box (50 Sticks)'],
    servingNote: 'Taken fresh out of the mould onto a wooden stick for easy eating.',
    isSignature: false,
    isSugarFree: false,
    image: pistaKesarStickImg,
    imageAlt: 'Traditional cone-shaped Punjabi stick kulfi surrounded by whole pistachios and saffron strands',
  },
  {
    slug: 'classic-roll-cut-kulfi',
    name: 'Classic Roll Cut Kulfi',
    category: 'Roll Cut & Slices',
    tagline: 'Thick malai kulfi roll sliced fresh into round pieces at the shop.',
    description:
      'Frozen as a solid round roll of thick malai and rabdi, then freshly cut into neat round slices on a plate right when you order.',
    ingredients: ['Thick Milk Rabdi', 'Fresh Malai', 'Green Cardamom', 'Light Saffron'],
    packSizes: ['Plate (4 Slices)', 'Half Roll (250g)', 'Full Roll (500g)'],
    servingNote: 'Cut fresh on a plate, great for sharing with family after dinner.',
    isSignature: true,
    isSugarFree: false,
    image: rollCutKulfiImg,
    imageAlt: 'White Classic Roll Cut kulfi log beside freshly sliced round pieces',
  },
  {
    slug: 'sugar-free-malai-dryfruit-kulfi',
    name: 'Sugar-Free Malai & Dryfruit Kulfi',
    category: 'Sugar-Free Range',
    tagline: 'No added sugar. Made with pure milk and rolled in roasted almonds.',
    description:
      'Made for people avoiding sugar who still want real kulfi taste. Slow-cooked buffalo milk gives natural mild sweetness, coated generously with roasted almonds and cashews.',
    ingredients: ['Pure Buffalo Milk', 'Roasted Almonds', 'Chopped Cashews', 'Stevia Extract', 'Cardamom'],
    packSizes: ['Single Stick (80g)', 'Single Matka (100g)', 'Family Pack (6 Sticks)'],
    servingNote: 'Made in separate clean vessels with zero cane sugar, syrup, or jaggery.',
    isSignature: false,
    isSugarFree: true,
    image: rajwadiDryfruitImg,
    imageAlt: 'Two Sugar-Free Malai Dryfruit kulfis coated in chopped roasted almonds alongside whole almonds',
  },
  {
    slug: 'gulab-rose-roll-cut',
    name: 'Gulab Rose Roll Cut Kulfi',
    category: 'Roll Cut & Slices',
    tagline: 'Real rose petal cream frozen into rolls and cut into cool slices.',
    description:
      'Fragrant rose petals and gentle gulkand flavor mixed into thick cooked milk, frozen in rolls and cut fresh into smooth slices.',
    ingredients: ['Thick Milk', 'Rose Petal Mix', 'Gulkand', 'Cardamom'],
    packSizes: ['Plate (4 Slices)', 'Half Roll (250g)', 'Full Roll (500g)'],
    servingNote: 'Light and refreshing after a spicy Gujarati meal.',
    isSignature: false,
    isSugarFree: false,
    image: roseRollCutImg,
    imageAlt: 'Pink Gulab Rose Roll Cut kulfi roll beside three cut slices',
  },
  {
    slug: 'afghani-anjeer-matka-kulfi',
    name: 'Afghani Anjeer Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Soft soaked dried figs blended into thick mava milk.',
    description:
      'Sweet dried figs are soaked in warm milk, ground fine, and mixed into our mava batch so you taste real fig sweetness and natural seeds in every bite.',
    ingredients: ['Pure Buffalo Milk', 'Soaked Dried Figs', 'House Mava', 'Cardamom'],
    packSizes: ['Single Stick (80g)', 'Single Matka (100g)', 'Family Box (6 pcs)'],
    servingNote: 'Naturally sweet from real figs with very little added sugar.',
    isSignature: false,
    isSugarFree: false,
    image: anjeerFigImg,
    imageAlt: 'Two Afghani Anjeer fig kulfis plated beside whole dried figs',
  },
  {
    slug: 'gir-kesar-mango-matka-kulfi',
    name: 'Gir Kesar Mango Matka Kulfi',
    category: 'Matka Kulfi',
    tagline: 'Real Gir Kesar mango pulp mixed with thick chilled milk.',
    description:
      'Made with real Gir Kesar mango pulp instead of artificial flavoring, paired with whole roasted cashews for a smooth seasonal treat.',
    ingredients: ['Gir Kesar Mango Pulp', 'Thick Buffalo Milk', 'Roasted Cashews', 'Sugar'],
    packSizes: ['Single Stick (80g)', 'Single Matka (100g)', 'Family Box (6 pcs)'],
    servingNote: 'Best enjoyed chilled straight from the freezer.',
    isSignature: false,
    isSugarFree: false,
    image: mangoKesarImg,
    imageAlt: 'Two bright orange Gir Kesar Mango kulfi sticks plated with cashews and saffron',
  },
  {
    slug: 'choco-almond-crunch-stick',
    name: 'Choco-Almond Crunch Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Creamy milk kulfi dipped in dark chocolate and roasted almonds.',
    description:
      'Classic milk kulfi dipped in smooth chocolate and rolled immediately in hand-chopped roasted almonds and cashews.',
    ingredients: ['Milk Mava Base', 'Dark Chocolate Coating', 'Roasted Almonds', 'Cashews'],
    packSizes: ['Single Stick (85g)', 'Family Box (6 Sticks)', 'Party Pack (24 Sticks)'],
    servingNote: 'Crisp chocolate-nut shell outside with soft creamy kulfi inside.',
    isSignature: false,
    isSugarFree: false,
    image: chocoNutCrunchImg,
    imageAlt: 'Three chocolate and crushed-almond coated stick kulfis',
  },
  {
    slug: 'punjabi-cocoa-kaju-stick',
    name: 'Punjabi Cocoa & Kaju Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Roasted cashews mixed into smooth cocoa milk kulfi.',
    description:
      'A popular family and kids favorite made with real cocoa powder, slow-cooked buffalo milk, and crunchy cashew pieces.',
    ingredients: ['Pure Milk', 'Cocoa Powder', 'Roasted Cashews', 'Sugar'],
    packSizes: ['Single Stick (80g)', 'Family Box (6 Sticks)'],
    servingNote: 'Smooth chocolate dairy taste without heavy syrup.',
    isSignature: false,
    isSugarFree: false,
    image: punjabiStickImg,
    imageAlt: 'Two Punjabi Cocoa and Kaju kulfi sticks plated alongside cashews',
  },
  {
    slug: 'gulkand-badam-stick',
    name: 'Gulkand & Badam Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Sweet rose gulkand paired with crunchy almond pieces.',
    description:
      'Traditional rose gulkand mixed into sweet mava cream and finished with crunchy toasted almonds.',
    ingredients: ['Thick Milk', 'Rose Gulkand', 'Whole Almonds', 'Cardamom'],
    packSizes: ['Single Stick (80g)', 'Family Box (6 Sticks)'],
    servingNote: 'Cool and floral taste for warm Gujarat nights.',
    isSignature: false,
    isSugarFree: false,
    image: roseGulkandImg,
    imageAlt: 'Two pink Gulkand and Badam stick kulfis with whole almonds',
  },
  {
    slug: 'desi-jamun-stick',
    name: 'Desi Jamun Fruit Stick',
    category: 'Punjabi Stick Kulfi',
    tagline: 'Tangy purple jamun fruit balanced with light cream and black salt.',
    description:
      'Fresh jamun fruit pulp mixed with light milk cream and a pinch of kala namak for a refreshing sweet and tangy taste.',
    ingredients: ['Jamun Fruit Pulp', 'Light Milk Cream', 'Black Salt', 'Sugar'],
    packSizes: ['Single Stick (75g)', 'Family Box (6 Sticks)'],
    servingNote: 'Eat right away while chilled for the best tangy flavor.',
    isSignature: false,
    isSugarFree: false,
    image: jamunKulfiImg,
    imageAlt: 'Purple Desi Jamun fruit stick kulfi',
  },
];
