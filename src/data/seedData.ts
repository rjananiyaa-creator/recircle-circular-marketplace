import {
  InnovationProject,
  MaterialListing,
  MaterialType,
  PickupItem,
  RewardItem,
  UserRole,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_circular_1796992783499.jpg';
export const HUB_PLANTER_IMAGE = '/src/assets/images/hub_planter_1796992782341.jpg';
export const HUB_ACOUSTIC_IMAGE = '/src/assets/images/hub_acoustic_tiles_1796992783127.jpg';

export const TYPE_LABELS: Record<MaterialType, string> = {
  plastic: 'Plastic',
  paper: 'Paper',
  ewaste: 'E-waste',
  metal: 'Metal',
  organic: 'Organic',
  textile: 'Textile',
};

export const TYPE_ICONS: Record<MaterialType, string> = {
  plastic: 'recycling',
  paper: 'inventory_2',
  ewaste: 'memory',
  metal: 'hardware',
  organic: 'compost',
  textile: 'checkroom',
};

// kg CO2e saved per kg diverted from landfill/virgin production
export const CO2_FACTORS: Record<MaterialType, number> = {
  plastic: 1.85,
  paper: 1.15,
  ewaste: 4.2,
  metal: 3.6,
  organic: 0.75,
  textile: 2.4,
};

export const ROLE_META: Record<
  UserRole,
  { label: string; summary: string; primaryActionLabel: string; primaryRoute: 'list-waste' | 'marketplace' | 'innovation' }
> = {
  generator: {
    label: 'Waste Generator',
    summary: 'List sorted surplus materials for local collection and track diversion credits.',
    primaryActionLabel: 'List waste',
    primaryRoute: 'list-waste',
  },
  collector: {
    label: 'Collector / Recycler',
    summary: 'Claim nearby sorted batches, coordinate pickup windows, and verify weights.',
    primaryActionLabel: 'Browse marketplace',
    primaryRoute: 'marketplace',
  },
  innovator: {
    label: 'Innovator / Upcycler',
    summary: 'Source clean feedstock streams and publish circular product blueprints.',
    primaryActionLabel: 'Explore innovation hub',
    primaryRoute: 'innovation',
  },
};

export const DEFAULT_LISTINGS: MaterialListing[] = [
  {
    id: 'lst_1',
    title: 'Sorted HDPE Plastic Bottles',
    type: 'plastic',
    qty: 42,
    distance: 1.8,
    location: 'Greenfield Community College',
    pickupTime: 'Today, 4:00 PM – 6:00 PM',
    notes: 'Rinsed, caps removed, baled in reusable crates.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrANoI2hf67cKancXzp3q-2Ye__s2-ACStoQgchQ9EBwlOIAPs_Y9XQ3u95ytn82gdn60huX-c1PPF_mmye_54JnRfF4m_Huxk9RvQk244Cie_8r9RzQ1nrJf-JbAYzmJR3e90X64sfRoi-4VkstAxxNgZW7HA6pj5mY9T2YgT2xoerS8o9mCGKoDFgBCRRf7DTkE-cy1WZ29UtBSbLagEO_ncPbjwfIzxIFFncDsW6wUHo',
    requested: false,
  },
  {
    id: 'lst_2',
    title: 'Clean Corrugated Cardboard',
    type: 'paper',
    qty: 68,
    distance: 2.4,
    location: 'Oakridge Organic Market',
    pickupTime: 'Tomorrow, 9:00 AM – 12:00 PM',
    notes: 'Flattened dry shipping boxes tied in bundles.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC4vFAJGw514GEcIbHy_lRf1Z3bXrMxbLoiqihzXvYOf7xpyCnEq-6B_lRgqND0RdHiVcJ2kOLeOBl0nEO3x_gbsvu4PTTd7LyQJj4ywIJS5_8GbIcK5dtdh3UTI7GXWfmbiCkprZsNxdaiiC9jWqXTkFhoKgSuDY2gCu25IpzCqYINPth4agJrL_nUPZ_5zec8F84t5x55NnVHZXphoEXNxO4vzartu7l08ckPrXusgwJIoEY2Vw',
    requested: false,
  },
  {
    id: 'lst_3',
    title: 'Dismantled PCBs & Copper Coils',
    type: 'ewaste',
    qty: 14,
    distance: 4.1,
    location: 'TechRepair Co-op, Suite 4',
    pickupTime: 'Tomorrow, 2:00 PM – 5:00 PM',
    notes: 'Sorted motherboards, copper windings, and heatsinks.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6wUdDl8BsEmRhOdOL7OSj3J5pe6ERx1eQH5XNHTVkSwCOTrkUCiezr_-qDCWFqfuzLy365ECWOc_BHglTwZKt-AZC271r68JXPsMGlAxlt0HIb5LtviZaPE6TtgsMbcubzRTBk_7TiWeFYIBBNUKE7Fh8PutTdUyanqP95IeU5PJqtkbyrdMElHqkCNnLKk_elcfJ6JJWiD9F8MO7jHPA1RBXCQ_BHA7KK_Xx60Ow9YsKeA',
    requested: false,
  },
  {
    id: 'lst_4',
    title: 'Unbleached Cotton & Denim Offcuts',
    type: 'textile',
    qty: 31,
    distance: 2.9,
    location: 'Loom & Thread Studio',
    pickupTime: 'Today, 4:00 PM – 6:00 PM',
    notes: 'Clean natural fiber scraps ideal for acoustic tiles or bags.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDRzrWXMxfeu-y1Gnz1lfBYTgh-Smohnw9_wJWuw3a8XNMQJczbCVH6t-_pcfgmTKggPGW-0uiBfxOnZiD8GDYG8SmpXeyOLQQVKyyAXqyF3p7gZJvelJVYzeQIzYZr9DQPnapbTzRWqarG3xmrhzEIOSSbQXlhoFny-YgORff1duo4Zs75tz2jSd0o6GMPoeNeZO-CYR6JrjLQ0psGSG3JABsyZascEpWcNhN99JAdXYsHr_E',
    requested: false,
  },
  {
    id: 'lst_5',
    title: 'Food-Grade Aluminum Tins',
    type: 'metal',
    qty: 24,
    distance: 6.5,
    location: 'Harbor Roasters Cafe',
    pickupTime: 'Weekend Morning',
    notes: 'Washed and crushed aluminum cans and coffee tins.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB--9UioGSyPW61l4tzscRvnNnxqFPZn7bdnv6BwpWsed5MyCW4IpIwHnugFvFBn8m-zJFHlRmdCZL1M40GoKNDC4c6UQ5K-7rMbxkNJ9Hr1_frCuSql_N6Ef4M1zC5KwJNVmD7DdrO7cn6IlgRMQDt7lmtp7dow47iby-berQcjU81oKlb_DwkEsuSxhZ09VJ7xpLUCoX_ZyTyVvd9D39d1FcLETDcD3Srzf4YORF4cAdG1UDxjQ',
    requested: false,
  },
  {
    id: 'lst_6',
    title: 'Spent Espresso Grounds & Chaff',
    type: 'organic',
    qty: 55,
    distance: 1.4,
    location: 'Cedar Street Bakery',
    pickupTime: 'Tomorrow, 9:00 AM – 12:00 PM',
    notes: 'Nitrogen-rich grounds for urban mushroom farming or compost.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAj9MmrR8s4XMN7Siq1L8JPMcLW9n2lp66heTDVkVnvykK9lZlPLraRP_r1MUCBL0Wk5kWnKabSkR4jObZvpVZnLvGb0OAl4OY8KpHaUFIQcS2AQU_IQJpSN-Ltsi5_cshUXUu-iRvjlba96j8pl6X_HikPkgZupjW7vCMJ9DJdBYzDej47vlwYJ40ohLyLC4cIFqS1BOn7sUuJFhlLTvtrwzMdrdir51-0svG4CEkNafpuaQ',
    requested: false,
  },
];

export const DEFAULT_PICKUPS: PickupItem[] = [
  {
    id: 'pk_seed_1',
    title: 'Baled Kraft Paper & Tube Cores',
    type: 'paper',
    qty: 48,
    location: 'Northside Print Collective',
    pickupTime: 'Today, 1:00 PM – 3:00 PM',
    stage: 2,
    updated: '35 mins ago',
    collectorName: 'Metro Cycle Co-op',
  },
  {
    id: 'pk_seed_2',
    title: 'Post-Consumer PET Flake Crates',
    type: 'plastic',
    qty: 36,
    location: 'Civic Recreation Center',
    pickupTime: 'Yesterday, 4:30 PM',
    stage: 3,
    updated: 'Yesterday',
    collectorName: 'GreenRoute Cargo Bike',
  },
];

export const DEFAULT_INNOVATIONS: InnovationProject[] = [
  {
    id: 'inv_1',
    title: 'Injection-Molded HDPE Geometric Planters',
    author: 'Maya Linwood · Studio ReForm',
    feedstockType: 'plastic',
    feedstockKg: 18,
    summary:
      'Shredded #2 HDPE milk jugs and bottle caps compression-molded into UV-stable modular planters with natural mineral speckle.',
    status: 'In Production',
    likes: 34,
    liked: false,
    image: HUB_PLANTER_IMAGE,
    steps: [
      'Wash & color-sort HDPE batches',
      'Granulate to 4mm flakes',
      'Heat press at 175°C in steel mold',
    ],
  },
  {
    id: 'inv_2',
    title: 'Pressed Cotton & Denim Acoustic Hex Tiles',
    author: 'Julian Vance · SoundLoom Lab',
    feedstockType: 'textile',
    feedstockKg: 26,
    summary:
      'Unbleached cotton and indigo denim studio offcuts carded with plant-based starch binder for NRC 0.75 architectural wall absorption.',
    status: 'Open Blueprint',
    likes: 27,
    liked: false,
    image: HUB_ACOUSTIC_IMAGE,
    steps: [
      'Shred offcuts into raw fluff fiber',
      'Blend 12% bio-starch binder',
      'Steam-press into interlocking hex molds',
    ],
  },
  {
    id: 'inv_3',
    title: 'Mycelium-Espresso Urban Grow Blocks',
    author: 'Nadia Okafor · Canopy Fungi',
    feedstockType: 'organic',
    feedstockKg: 40,
    summary:
      'Pasteurized spent coffee chaff and grounds inoculated with oyster mushroom spawn to yield fresh harvests before returning as garden compost.',
    status: 'Prototype',
    likes: 19,
    liked: false,
    image: DEFAULT_LISTINGS[5].image,
    steps: [
      'Collect fresh bakery grounds within 24h',
      'Mix with 20% cardboard pellets',
      'Inoculate and incubate for 14 days',
    ],
  },
];

export const DEFAULT_REWARDS: RewardItem[] = [
  {
    id: 'rw_1',
    partner: 'Harbor Roasters Cafe',
    title: '5 Free Zero-Waste Pour-Overs',
    description: 'Bring your reusable tumbler for five specialty pour-over coffees.',
    pointsCost: 120,
    category: 'Local Cafe',
    code: 'RECIRCLE-COFF-05',
    redeemed: false,
  },
  {
    id: 'rw_2',
    partner: 'Eastside Tool Library',
    title: '3-Month Maker & Repair Pass',
    description: 'Unlimited borrowing of woodworking, sewing, and electronics repair tools.',
    pointsCost: 240,
    category: 'Workshop Access',
    code: 'RECIRCLE-TOOL-90',
    redeemed: false,
  },
  {
    id: 'rw_3',
    partner: 'Oakridge Organic Market',
    title: '$15 Bulk Pantry Refill Credit',
    description: 'Redeemable toward grains, oils, soaps, and dry goods in refill containers.',
    pointsCost: 180,
    category: 'Grocery Refill',
    code: 'RECIRCLE-BULK-15',
    redeemed: false,
  },
  {
    id: 'rw_4',
    partner: 'GreenRoute Logistics',
    title: '2 Priority Cargo-Bike Pickups',
    description: 'Zero-emission scheduled doorstep collection for batches up to 60 kg.',
    pointsCost: 150,
    category: 'Transport',
    code: 'RECIRCLE-BIKE-02',
    redeemed: false,
  },
];
