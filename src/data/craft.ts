export interface CateringPackage {
  name: string;
  idealFor: string;
  minimumOrder: string;
  servingDetail: string;
  rateNote: string;
}

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    name: 'Live Matka & Roll-Cut Counter',
    idealFor: 'Weddings, Sangeet & Engagement Receptions (150–1,000+ Guests)',
    minimumOrder: '150 Servings',
    servingDetail:
      'Dedicated uniformed counter staff, fired clay kulhads, ice-salt brass barrel, and 4 signature flavors sliced live.',
    rateNote: 'Custom Event Quote',
  },
  {
    name: 'Dry-Ice Celebration Boxes',
    idealFor: 'Family Gatherings, Corporate Milestones & Festive Gifting',
    minimumOrder: '25 Sticks / 6 Matkas',
    servingDetail:
      'Insulated thermocol dispatch packed with food-grade dry ice that holds frozen texture for 4–6 hours without refrigeration.',
    rateNote: 'Assorted Packs',
  },
  {
    name: 'Wholesale & Trade Supply',
    idealFor: 'Caterers, Sweet Marts & Restaurants Across South Gujarat',
    minimumOrder: '100 Sticks / 40 Matkas',
    servingDetail:
      'Direct dispatch from our Aai Mata Chowk wholesale hub with standardized batch packing and scheduled cold transport.',
    rateNote: 'Wholesale Rates',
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
    title: 'First Copper-Bottom Kadhai in Surat',
    detail:
      'Founded in Surat in 1986, serving slow-simmered mava malai and kesar pista kulfi chilled inside earthen clay matkas packed with crushed ice and rock salt.',
  },
  {
    year: '1998',
    title: 'Direct South Gujarat Buffalo Dairy Sourcing',
    detail:
      'Established morning whole-milk collection from trusted regional dairy farmers—keeping batches free of milk powder, vegetable fat, or artificial thickeners.',
  },
  {
    year: '2012',
    title: 'Roll-Cut Moulds & Sugar-Free Dairy Range',
    detail:
      'Added counter-sliced roll-cut medallions and a dedicated no-added-sugar dryfruit kulfi line crafted with the same slow-reduced buffalo milk base.',
  },
  {
    year: 'Today',
    title: 'Five Surat Counters & Aai Mata Chowk Wholesale Hub',
    detail:
      'Serving late-night families across Aai Mata Chowk, Narayan Nagar, Katargam, Yogi Chowk, and Kadodara alongside event catering across South Gujarat.',
  },
];
