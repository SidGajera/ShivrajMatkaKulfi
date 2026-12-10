export interface OutletLocation {
  id: string;
  name: string;
  area: string;
  landmarkAddress: string;
  hours: string;
  closingTime: string;
  isLateNight: boolean;
  isWholesaleHub: boolean;
  phone: string;
  whatsapp: string;
  googleMapsUrl: string;
  lat: number;
  lng: number;
}

export const SURAT_OUTLETS: OutletLocation[] = [
  {
    id: 'aai-mata-chowk',
    name: 'Shivraj Matka Kulfi — Aai Mata Chowk',
    area: 'Aai Mata Chowk',
    landmarkAddress:
      'Main Retail Counter & Wholesale Dispatch Hub, Near Aai Mata Chowk BRTS, Parvat Patiya, Surat, Gujarat 395010',
    hours: '11:00 AM – 01:00 AM (Daily)',
    closingTime: '1:00 AM',
    isLateNight: true,
    isWholesaleHub: true,
    phone: '+91 98250 19861',
    whatsapp: '+91 98250 19861',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shivraj+Matka+Kulfi+Aai+Mata+Chowk+Surat+Gujarat',
    lat: 21.1924,
    lng: 72.8617,
  },
  {
    id: 'narayan-nagar',
    name: 'Shivraj Matka Kulfi — Narayan Nagar',
    area: 'Narayan Nagar (Singanpor Road)',
    landmarkAddress:
      'Shop 3, Ground Floor, Near Narayan Nagar Char Rasta, Singanpor Road, Surat, Gujarat 395004',
    hours: '12:00 PM – 12:30 AM (Daily)',
    closingTime: '12:30 AM',
    isLateNight: true,
    isWholesaleHub: false,
    phone: '+91 98250 19862',
    whatsapp: '+91 98250 19862',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shivraj+Matka+Kulfi+Narayan+Nagar+Singanpor+Road+Surat+Gujarat',
    lat: 21.2258,
    lng: 72.8152,
  },
  {
    id: 'katargam',
    name: 'Shivraj Matka Kulfi — Katargam',
    area: 'Katargam',
    landmarkAddress:
      'Near Gajera Circle, Katargam Main Road, Opposite Community Hall Lane, Surat, Gujarat 395004',
    hours: '11:30 AM – 12:30 AM (Daily)',
    closingTime: '12:30 AM',
    isLateNight: true,
    isWholesaleHub: false,
    phone: '+91 98250 19863',
    whatsapp: '+91 98250 19863',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shivraj+Matka+Kulfi+Katargam+Surat+Gujarat',
    lat: 21.2266,
    lng: 72.8312,
  },
  {
    id: 'yogi-chowk',
    name: 'Shivraj Matka Kulfi — Yogi Chowk',
    area: 'Yogi Chowk',
    landmarkAddress:
      'Ground Floor Arcade, Near Yogi Chowk Circle, Punagam–Varachha Road, Surat, Gujarat 395010',
    hours: '12:00 PM – 01:00 AM (Daily)',
    closingTime: '1:00 AM',
    isLateNight: true,
    isWholesaleHub: false,
    phone: '+91 98250 19864',
    whatsapp: '+91 98250 19864',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shivraj+Matka+Kulfi+Yogi+Chowk+Surat+Gujarat',
    lat: 21.2135,
    lng: 72.8886,
  },
  {
    id: 'kadodara',
    name: 'Shivraj Matka Kulfi — Kadodara',
    area: 'Kadodara',
    landmarkAddress:
      'Near Kadodara Char Rasta, Surat–Bardoli Highway Road, Kadodara, Surat, Gujarat 394327',
    hours: '11:00 AM – 11:30 PM (Daily)',
    closingTime: '11:30 PM',
    isLateNight: false,
    isWholesaleHub: false,
    phone: '+91 98250 19865',
    whatsapp: '+91 98250 19865',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shivraj+Matka+Kulfi+Kadodara+Surat+Gujarat',
    lat: 21.1683,
    lng: 72.9598,
  },
];
