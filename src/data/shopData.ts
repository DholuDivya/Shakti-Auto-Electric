export interface WorkshopStandard {
  number: string;
  title: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  vehicle: string;
  comment: string;
}

export const SHOP_INFO = {
  name: 'Shakti Auto Electric',
  descriptor: 'Authorized Exide Battery Dealer · Mankuwa · Since 1998',
  address: 'Bhuj–Nakhatrana Road, Mankuwa, Gujarat 370030',
  plusCode: '6H55+MP Mankuwa',
  phone: '9825074614',
  phoneClean: '9825074614',
  whatsappNumber: '919825074614',
  hours: 'Mon – Sat, 9:00 AM – 9:00 PM',
  hoursFull: 'Monday to Saturday, 9:00 AM – 9:00 PM (Closed Sunday)',
  rating: '4.9',
  reviewCount: '120+',
  mapsLink: 'https://maps.app.goo.gl/yyoCwuKYgbDm9djf9',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Shakti+Auto+Electric+Mankuwa+Gujarat+370030&output=embed',
};

export const WORKSHOP_STANDARDS: WorkshopStandard[] = [
  {
    number: '01',
    title: 'Genuine Exide Batteries',
    description:
      'Factory-sealed 2-wheeler and 4-wheeler Exide batteries with official digital GST warranty registration.',
  },
  {
    number: '02',
    title: 'Free Diagnostic Check',
    description:
      'Digital battery load testing and alternator output inspection before recommending any replacement.',
  },
  {
    number: '03',
    title: 'Wiring & Dynamo Craft',
    description:
      'Over 25 years tracing complex car wiring faults, overhauling cell dynamos, and rebuilding starter motors.',
  },
  {
    number: '04',
    title: 'Repair Before Replace',
    description:
      'Straightforward estimates with OEM-grade relays and spares, plus fair buyback value on old batteries.',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Rajesh Patel',
    vehicle: 'Maruti Swift Dzire',
    comment:
      'My car failed to start near Mankuwa highway. They tested both the battery and alternator immediately, fitted an original Exide unit with digital warranty, and charged a very fair price.',
  },
  {
    id: 'rev-2',
    name: 'Imran Sama',
    vehicle: 'Mahindra Scorpio',
    comment:
      'Had recurring fuse issues and dim headlights that two other garages could not trace. They found the wiring fault in under an hour and fixed it cleanly.',
  },
  {
    id: 'rev-3',
    name: 'Kishore Jadeja',
    vehicle: 'Honda Activa & Toyota Innova',
    comment:
      'Reliable workshop in Mankuwa for both scooters and SUVs. Honest guidance, neat workmanship, and genuine Exide stock with proper billing.',
  },
];
