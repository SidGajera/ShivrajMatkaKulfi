export interface CateringPackage {
  name: string;
  idealFor: string;
  minimumOrder: string;
  servingDetail: string;
  rateNote: string;
}

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    name: 'Live Matka & Roll-Cut Stall',
    idealFor: 'Weddings, Sangeet & Receptions (150 to 1,000+ Guests)',
    minimumOrder: '150 Servings',
    servingDetail:
      'Includes our trained server, fired clay matkas, traditional ice-salt barrel, and 4 signature flavors sliced live for guests.',
    rateNote: 'Custom Event Rate',
  },
  {
    name: 'Travel & Gift Boxes',
    idealFor: 'Family Parties, Office Events & Diwali Gifting',
    minimumOrder: '25 Sticks / 6 Matkas',
    servingDetail:
      'Packed in insulated boxes with food-grade dry ice so the kulfi stays frozen solid for 4 to 6 hours without a freezer.',
    rateNote: 'Mixed Flavors',
  },
  {
    name: 'Bulk Orders for Shops & Caterers',
    idealFor: 'Caterers, Sweet Marts & Restaurants in Surat & Vadodara',
    minimumOrder: '100 Sticks / 40 Matkas',
    servingDetail:
      'Direct delivery from our Aai Mata Chowk kitchen hub with clean batch packing and scheduled cold transport.',
    rateNote: 'Bulk Pricing',
  },
];

export interface CraftMilestone {
  year: string;
  title: string;
  detail: string;
}

export const CRAFT_MILESTONES: CraftMilestone[] = [
  {
    year: '1986',
    title: 'Started in Surat with Slow-Cooked Kulfi',
    detail:
      'Started in Surat in 1986, making thick mava malai and kesar pista kulfi set in real clay matkas packed with ice and rock salt.',
  },
  {
    year: '1998',
    title: 'Milk Straight from Our Own Dairy Farm',
    detail:
      'Set up daily morning milk supply straight from our own South Gujarat dairy farm, keeping every batch free from milk powder, vegetable oil, or thickeners.',
  },
  {
    year: '2012',
    title: 'Roll-Cut Slices & Sugar-Free Kulfi',
    detail:
      'Added fresh counter-cut roll slices and a sugar-free dryfruit range made with the same pure buffalo milk base.',
  },
  {
    year: 'Today',
    title: '6 Shops Across Surat & Vadodara',
    detail:
      'Serving families late into the night across Aai Mata Chowk, Narayan Nagar, Katargam, Yogi Chowk, Kadodara in Surat, and Diwalipura in Vadodara.',
  },
];
