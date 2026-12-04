import { BRAND_CONFIG } from './brand';

export type BestSellerTab =
  | 'All'
  | 'Metabolic'
  | 'Cellular'
  | 'Secretagogue'
  | 'Neuro'
  | 'Dermal'
  | 'Blends';

export type ProductCategory = Exclude<BestSellerTab, 'All'> | 'Lab supplies';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  subtitle: string;
  purity: string;
  dosage: string;
  price: number;
  image: string;
  featured?: boolean;
  badge?: string;
}

export interface CategoryCardItem {
  id: string;
  title: string;
  countLabel: string;
  image: string;
  tabFilter: Exclude<BestSellerTab, 'All'>;
  arrowIcon: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface QualityStep {
  step: string;
  title: string;
  description: string;
  icon: string;
  highlighted: boolean;
}

export interface CoaTestRow {
  test: string;
  method: string;
  result: string;
}

export interface CoaDocument {
  title: string;
  lotLabel: string;
  status: string;
  statusIcon: string;
  footerIcon: string;
  rows: CoaTestRow[];
  verifiedText: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface BundleTier {
  id: string;
  vialsLabel: string;
  discountLabel: string;
  discountRate: number;
  minVials: number;
  description: string;
  vialCount: number;
  ctaLabel: string;
  ctaIcon: string;
  bestValue?: boolean;
  badgeText?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
  tabFilter?: BestSellerTab | 'Lab supplies';
  highlight?: boolean;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UtilityMessage {
  id: string;
  text: string;
  icon: string;
}

export const UTILITY_MESSAGES: UtilityMessage[] = [
  {
    id: 'purity',
    text: '99%+ purity, third-party tested',
    icon: '/assets/icons/shield-utility.svg',
  },
  {
    id: 'shipping',
    text: 'Free tracked shipping over $250 CAD',
    icon: '/assets/icons/truck-utility.svg',
  },
];

export const UTILITY_LINKS: NavLink[] = [
  { label: 'Track order', href: '#coa-library' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#footer' },
];

export const HEADER_ICONS = {
  search: '/assets/icons/search-header.svg',
  user: '/assets/icons/user.svg',
  bag: '/assets/icons/bag-header.svg',
} as const;

export const CATEGORY_NAV_LINKS: NavLink[] = [
  { label: 'Metabolic', href: '#best-sellers', tabFilter: 'Metabolic' },
  { label: 'Cellular', href: '#best-sellers', tabFilter: 'Cellular' },
  { label: 'Dermal', href: '#best-sellers', tabFilter: 'Dermal' },
  { label: 'Secretagogue', href: '#best-sellers', tabFilter: 'Secretagogue' },
  { label: 'Neuro', href: '#best-sellers', tabFilter: 'Neuro' },
  { label: 'Blends', href: '#best-sellers', tabFilter: 'Blends' },
  { label: 'Lab supplies', href: '#best-sellers', tabFilter: 'Lab supplies' },
  { label: 'COA Library', href: '#coa-library', highlight: true },
  { label: 'Bundles', href: '#bundles' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'retatrutide-50mg',
    slug: 'retatrutide-50mg',
    name: 'Retatrutide',
    category: 'Metabolic',
    categoryLabel: 'METABOLIC',
    subtitle: '50mg · $5.80/mg',
    purity: '99.6%',
    dosage: '50mg',
    price: 290,
    image: BRAND_CONFIG.vialImage,
    featured: true,
    badge: 'Best Seller',
  },
  {
    id: 'cjc-1295-ipamorelin',
    slug: 'cjc-1295-ipamorelin',
    name: 'CJC-1295 + Ipamorelin',
    category: 'Secretagogue',
    categoryLabel: 'SECRETAGOGUE',
    subtitle: '5mg / 5mg blend',
    purity: '99.4%',
    dosage: '5mg / 5mg',
    price: 75,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'glp-1-s-10mg',
    slug: 'glp-1-s-10mg',
    name: 'GLP-1 (S)',
    category: 'Metabolic',
    categoryLabel: 'METABOLIC',
    subtitle: '10mg · $8.00/mg',
    purity: '99.63%',
    dosage: '10mg',
    price: 80,
    image: BRAND_CONFIG.vialImage,
    featured: true,
  },
  {
    id: 'ss-31-10mg',
    slug: 'ss-31-10mg',
    name: 'SS-31',
    category: 'Cellular',
    categoryLabel: 'CELLULAR',
    subtitle: '10mg · $7.00/mg',
    purity: '99.5%',
    dosage: '10mg',
    price: 70,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'thymosin-alpha-1',
    slug: 'thymosin-alpha-1',
    name: 'Thymosin Alpha-1',
    category: 'Cellular',
    categoryLabel: 'CELLULAR',
    subtitle: '5mg · $12.00/mg',
    purity: '99.5%',
    dosage: '5mg',
    price: 59.99,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'cagrilintide-10mg',
    slug: 'cagrilintide-10mg',
    name: 'Cagrilintide',
    category: 'Metabolic',
    categoryLabel: 'METABOLIC',
    subtitle: '10mg · $9.50/mg',
    purity: '99.4%',
    dosage: '10mg',
    price: 95,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'semax-selank-10mg',
    slug: 'semax-selank-10mg',
    name: 'Semax / Selank',
    category: 'Neuro',
    categoryLabel: 'NEURO',
    subtitle: '10mg / 10mg blend',
    purity: '99.6%',
    dosage: '10mg / 10mg',
    price: 80,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: '5-amino-1mq-50mg',
    slug: '5-amino-1mq-50mg',
    name: '5-Amino-1MQ',
    category: 'Metabolic',
    categoryLabel: 'METABOLIC',
    subtitle: '50mg · $4.00/mg',
    purity: '99.5%',
    dosage: '50mg',
    price: 199.99,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'bpc-157-10mg',
    slug: 'bpc-157-10mg',
    name: 'BPC-157',
    category: 'Cellular',
    categoryLabel: 'CELLULAR',
    subtitle: '10mg · $6.50/mg',
    purity: '99.8%',
    dosage: '10mg',
    price: 65,
    image: BRAND_CONFIG.vialImage,
    featured: true,
    badge: '99.8% Purity',
  },
  {
    id: 'retatrutide-10mg',
    slug: 'retatrutide-10mg',
    name: 'Retatrutide 10mg',
    category: 'Metabolic',
    categoryLabel: 'METABOLIC',
    subtitle: '10mg · $13.50/mg',
    purity: '99.63%',
    dosage: '10mg',
    price: 135,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'ghk-cu-50mg',
    slug: 'ghk-cu-50mg',
    name: 'GHK-Cu',
    category: 'Dermal',
    categoryLabel: 'DERMAL',
    subtitle: '50mg · $1.10/mg',
    purity: '99.5%',
    dosage: '50mg',
    price: 55,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'snap-8-10mg',
    slug: 'snap-8-10mg',
    name: 'Snap-8',
    category: 'Dermal',
    categoryLabel: 'DERMAL',
    subtitle: '10mg · $4.90/mg',
    purity: '99.4%',
    dosage: '10mg',
    price: 49,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'bpc-tb500-blend',
    slug: 'bpc-tb500-blend',
    name: 'BPC-157 + TB-500',
    category: 'Blends',
    categoryLabel: 'BLENDS',
    subtitle: '10mg / 10mg blend',
    purity: '99.6%',
    dosage: '10mg / 10mg',
    price: 99,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'glow-blend-70mg',
    slug: 'glow-blend-70mg',
    name: 'GHK-Cu + BPC-157 + TB-500',
    category: 'Blends',
    categoryLabel: 'BLENDS',
    subtitle: '70mg blend',
    purity: '99.5%',
    dosage: '70mg',
    price: 125,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'ipamorelin-10mg',
    slug: 'ipamorelin-10mg',
    name: 'Ipamorelin',
    category: 'Secretagogue',
    categoryLabel: 'SECRETAGOGUE',
    subtitle: '10mg · $6.20/mg',
    purity: '99.5%',
    dosage: '10mg',
    price: 62,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'dsip-5mg',
    slug: 'dsip-5mg',
    name: 'DSIP',
    category: 'Neuro',
    categoryLabel: 'NEURO',
    subtitle: '5mg · $10.80/mg',
    purity: '99.4%',
    dosage: '5mg',
    price: 54,
    image: BRAND_CONFIG.vialImage,
  },
  {
    id: 'bacteriostatic-water-30ml',
    slug: 'bacteriostatic-water-30ml',
    name: 'Bacteriostatic Water',
    category: 'Lab supplies',
    categoryLabel: 'LAB SUPPLIES',
    subtitle: '30ml · USP sterile',
    purity: 'USP Sterile',
    dosage: '30ml',
    price: 18,
    image: BRAND_CONFIG.vialImage,
  },
];

export const BEST_SELLERS: Product[] = PRODUCTS.slice(0, 8);

export const BEST_SELLER_TABS: BestSellerTab[] = [
  'All',
  'Metabolic',
  'Cellular',
  'Secretagogue',
  'Neuro',
  'Dermal',
  'Blends',
];

function getProductById(id: string): Product {
  const match = PRODUCTS.find((item) => item.id === id);
  if (!match) {
    throw new Error(`Missing canonical product: ${id}`);
  }
  return match;
}

export const HERO_DATA = {
  badgeText: 'Lab-tested in Canada · every lot tracked',
  badgeIcon: '/assets/icons/badge-dot.svg',
  headlineHighlight: 'Lab-verified',
  headlineRemainder: ' peptides. Shipped across Canada.',
  subcopy:
    '52 research compounds, each with a published certificate of analysis. Order before 2 PM EST and it ships the same day by Canada Post Xpresspost.',
  primaryCtaLabel: 'Browse catalogue',
  primaryCtaIcon: '/assets/icons/arrow-white.svg',
  primaryCtaHref: '#best-sellers',
  secondaryCtaLabel: 'View COA library',
  secondaryCtaHref: '#coa-library',
  ratingSubtext: '5.0 from verified researchers',
  starIcon: '/assets/icons/star.svg',
  ellipseGraphic: '/assets/icons/hero-ellipse.svg',
  purityCard: {
    icon: '/assets/icons/check-hero.svg',
    title: 'HPLC 99.63%',
    subtitle: 'Independent lab',
  },
  dispatchCard: {
    icon: '/assets/icons/clock-hero.svg',
    title: 'Ships today',
    subtitle: 'Order before 2 PM EST',
  },
  featuredProduct: getProductById('glp-1-s-10mg'),
  featuredChipTitle: 'GLP-1 (S) · 10mg',
  featuredChipSubtext: 'Lot-tracked · COA published',
  featuredPlusIcon: '/assets/icons/plus-hero.svg',
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'third-party-tested',
    title: 'Third-party tested',
    description: 'HPLC and MS on every lot',
    icon: '/assets/icons/flask-trust.svg',
  },
  {
    id: 'coa-published',
    title: 'COA published',
    description: 'Read it before you order',
    icon: '/assets/icons/doc-trust.svg',
  },
  {
    id: 'same-day-dispatch',
    title: 'Same-day dispatch',
    description: 'Order before 2 PM EST',
    icon: '/assets/icons/shield-trust.svg',
  },
  {
    id: 'free-tracked-shipping',
    title: 'Free tracked shipping',
    description: 'On orders over $250 CAD',
    icon: '/assets/icons/truck-trust.svg',
  },
];

export const RESEARCH_CATEGORIES_SECTION = {
  title: 'Browse by research area',
  subtitle: 'Every category lists the lot data for each compound.',
  ctaLabel: 'Shop now',
};

export const RESEARCH_CATEGORIES: CategoryCardItem[] = [
  {
    id: 'cat-metabolic',
    title: 'Metabolic Research',
    countLabel: '14 products',
    image: BRAND_CONFIG.vialImage,
    tabFilter: 'Metabolic',
    arrowIcon: '/assets/icons/arrow-purple-sm.svg',
  },
  {
    id: 'cat-cellular',
    title: 'Cellular Research',
    countLabel: '9 products',
    image: BRAND_CONFIG.vialImage,
    tabFilter: 'Cellular',
    arrowIcon: '/assets/icons/arrow-purple-sm.svg',
  },
  {
    id: 'cat-secretagogue',
    title: 'Secretagogue Research',
    countLabel: '8 products',
    image: BRAND_CONFIG.vialImage,
    tabFilter: 'Secretagogue',
    arrowIcon: '/assets/icons/arrow-purple-sm.svg',
  },
  {
    id: 'cat-neuro',
    title: 'Neuro Research',
    countLabel: '8 products',
    image: BRAND_CONFIG.vialImage,
    tabFilter: 'Neuro',
    arrowIcon: '/assets/icons/arrow-purple-sm.svg',
  },
  {
    id: 'cat-dermal',
    title: 'Dermal Research',
    countLabel: '4 products',
    image: BRAND_CONFIG.vialImage,
    tabFilter: 'Dermal',
    arrowIcon: '/assets/icons/arrow-purple-sm.svg',
  },
  {
    id: 'cat-blends',
    title: 'Geroscience & Blends',
    countLabel: '5 products',
    image: BRAND_CONFIG.vialImage,
    tabFilter: 'Blends',
    arrowIcon: '/assets/icons/arrow-purple-sm.svg',
  },
];

export const BEST_SELLERS_SECTION = {
  title: 'Best sellers',
  viewAllLabel: 'View all 52 products',
  viewAllIcon: '/assets/icons/arrow-purple-md.svg',
};

export const QUALITY_SECTION = {
  title: 'How every lot is verified',
  subtitle: 'The same five steps for all 52 compounds. No exceptions.',
};

export const QUALITY_STEPS: QualityStep[] = [
  {
    step: 'Step 01',
    title: 'Sourced from vetted manufacturers',
    description:
      'Synthesis partners are chosen for consistency, and every production run gets its own lot number.',
    icon: '/assets/icons/flask-quality.svg',
    highlighted: true,
  },
  {
    step: 'Step 02',
    title: 'Tested by an independent lab',
    description:
      'HPLC purity and mass spec identity on every lot, plus endotoxin and heavy-metal screens.',
    icon: '/assets/icons/search-quality.svg',
    highlighted: true,
  },
  {
    step: 'Step 03',
    title: 'Certificate published',
    description:
      'Results go into the public COA library before the product is listed. Untested products are not sold.',
    icon: '/assets/icons/doc-quality.svg',
    highlighted: true,
  },
  {
    step: 'Step 04',
    title: 'Labelled and logged',
    description:
      'The lot number is printed on every vial, so each one traces back to its report.',
    icon: '/assets/icons/barcode-quality.svg',
    highlighted: false,
  },
  {
    step: 'Step 05',
    title: 'Dispatched the same day',
    description:
      'Paid before 2 PM EST? It is packed in plain packaging in Ontario and ships by Xpresspost.',
    icon: '/assets/icons/truck-trust.svg',
    highlighted: false,
  },
];

export const COA_SECTION = {
  kicker: 'PUBLISHED, NOT ON REQUEST',
  title: 'The certificate is on the product page.',
  description:
    'Check purity, identity and safety screens for the exact lot before you order. Older lots stay online too.',
  ctaLabel: 'Open the COA library',
  ctaIcon: '/assets/icons/arrow-white.svg',
  ctaHref: '#coa-library',
};

export const COA_DOCUMENT: CoaDocument = {
  title: 'Certificate of analysis',
  lotLabel: `Retatrutide 10mg  ·  Lot ${BRAND_CONFIG.lotPrefix}-RETA-02  ·  Sep 26, 2026`,
  status: 'Passed',
  statusIcon: '/assets/icons/check-coa.svg',
  footerIcon: '/assets/icons/doc-coa.svg',
  rows: [
    { test: 'Purity', method: 'HPLC-UV', result: '99.63%' },
    { test: 'Identity', method: 'Mass spec', result: 'Confirmed' },
    { test: 'Endotoxin', method: 'USP <85>', result: 'Pass' },
    { test: 'Heavy metals', method: 'USP <233>', result: 'Pass' },
  ],
  verifiedText: 'Independent third-party laboratory · full PDF in the COA library',
};

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'stat-compounds',
    value: '52',
    label: 'Compounds and lab supplies in stock',
  },
  {
    id: 'stat-coa',
    value: '100%',
    label: 'Lab-tested before listing',
  },
  {
    id: 'stat-dispatch',
    value: '2 PM',
    label: 'EST same-day dispatch cut-off',
  },
  {
    id: 'stat-rating',
    value: '5.0 / 5',
    label: 'Retatrutide rating, verified reviews',
  },
];

export const BUNDLE_SECTION = {
  title: 'Bundle and save',
  subtitle: 'Mix any compounds. The discount is applied automatically at checkout.',
};

export const BUNDLE_TIERS: BundleTier[] = [
  {
    id: 'tier-3',
    vialsLabel: '3+ vials',
    discountLabel: '5% off',
    discountRate: 0.05,
    minVials: 3,
    description:
      'Applied to every vial in the cart. Free tracked shipping over $250 CAD.',
    vialCount: 3,
    ctaLabel: 'Start a bundle',
    ctaIcon: '/assets/icons/arrow-dark.svg',
  },
  {
    id: 'tier-5',
    vialsLabel: '5+ vials',
    discountLabel: '10% off',
    discountRate: 0.1,
    minVials: 5,
    description:
      'Applied to every vial in the cart. Free tracked shipping over $250 CAD.',
    vialCount: 5,
    ctaLabel: 'Start a bundle',
    ctaIcon: '/assets/icons/arrow-dark.svg',
  },
  {
    id: 'tier-10',
    vialsLabel: '10+ vials',
    discountLabel: '20% off',
    discountRate: 0.2,
    minVials: 10,
    description:
      'Applied to every vial in the cart. Free tracked shipping over $250 CAD.',
    vialCount: 5,
    ctaLabel: 'Start a bundle',
    ctaIcon: '/assets/icons/arrow-purple-btn.svg',
    bestValue: true,
    badgeText: 'BEST VALUE',
  },
];

export function calculateBundleDiscount(totalVials: number): number {
  if (totalVials >= 10) return 0.2;
  if (totalVials >= 5) return 0.1;
  if (totalVials >= 3) return 0.05;
  return 0;
}

export const FAQ_SECTION = {
  kicker: 'HELP CENTRE',
  title: 'Frequently asked questions',
  subtitle: `Everything about ordering, shipping and lab testing at ${BRAND_CONFIG.brandName}.`,
  footerPrompt: 'Didn’t find it?',
  ctaLabel: 'View all FAQs',
  ctaIcon: '/assets/icons/arrow-dark.svg',
  plusIcon: '/assets/icons/plus-faq.svg',
  minusIcon: '/assets/icons/minus-faq.svg',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-coa',
    question: 'Do you provide COAs?',
    answer: `Yes. Every single batch released by ${BRAND_CONFIG.brandName} includes a third-party HPLC-UV and Mass Spectrometry Certificate of Analysis published in our COA library before the product is listed.`,
  },
  {
    id: 'faq-return',
    question: 'What is the return policy?',
    answer: `Due to the nature of the products, all sales are final and returns are not accepted. If you have a quality concern, email ${BRAND_CONFIG.supportEmail} and we will make it right.`,
  },
  {
    id: 'faq-ship',
    question: 'Where do you ship?',
    answer: `${BRAND_CONFIG.brandName} ships across all Canadian provinces and territories via tracked Canada Post Xpresspost. Orders over $250 CAD qualify automatically for free tracked shipping.`,
  },
  {
    id: 'faq-delivery',
    question: 'When will I get my order?',
    answer:
      'Paid orders received before 2 PM EST Monday through Friday are dispatched the same day from Ontario via Canada Post Xpresspost. Most destinations arrive within 1–3 business days.',
  },
  {
    id: 'faq-quality',
    question: 'How do you verify product quality?',
    answer:
      'Independent third-party laboratories perform blind HPLC-UV purity and mass spectrometry identity testing on every production lot, along with USP <85> endotoxin and USP <233> heavy-metal screening.',
  },
  {
    id: 'faq-research',
    question: 'What form will my product arrive in?',
    answer:
      'Every peptide arrives as a lyophilized (freeze-dried) powder in a sealed, tamper-evident glass vial labelled with its compound name and tracked lot number.',
  },
  {
    id: 'faq-water',
    question: 'Is Bacteriostatic Water required?',
    answer:
      'Lyophilized peptides require a sterile laboratory diluent such as USP bacteriostatic water prior to in-vitro reconstitution. Lab supplies can be added individually from the catalog.',
  },
  {
    id: 'faq-payment',
    question: 'What payment methods do you accept?',
    answer:
      'We accept Visa, Mastercard, Interac e-Transfer, and major cryptocurrencies over encrypted checkout.',
  },
];

export const DEFAULT_OPEN_FAQ_ID = FAQ_ITEMS[1].id;

export const FOOTER_NEWSLETTER = {
  title: 'Stay in the loop',
  subtitle: 'New lots, restocks and COA updates. One email at a time.',
  placeholder: 'Your email address',
  ctaLabel: 'Subscribe',
  icon: '/assets/icons/mail-newsletter.svg',
};

export const FOOTER_BRAND = {
  email: BRAND_CONFIG.supportEmail,
  emailIcon: '/assets/icons/mail-footer.svg',
  hoursText: 'Order before 2 PM EST for same-day dispatch',
  hoursIcon: '/assets/icons/clock-footer.svg',
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'SHOP',
    links: [
      { label: 'All products', href: '#best-sellers', tabFilter: 'All' },
      { label: 'Bundles', href: '#bundles' },
      {
        label: 'Laboratory supplies',
        href: '#best-sellers',
        tabFilter: 'Lab supplies',
      },
      { label: 'COA library', href: '#coa-library' },
    ],
  },
  {
    title: 'SUPPORT',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Shipping', href: '#trust' },
      { label: 'Track order', href: '#coa-library' },
      { label: 'Contact', href: '#footer' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About', href: '#quality' },
      { label: 'Quality', href: '#quality' },
      { label: 'Rewards', href: '#bundles' },
      { label: 'Terms', href: '#compliance' },
    ],
  },
];

export const COMPLIANCE_BAR = {
  icon: '/assets/icons/lock-compliance.svg',
  text: 'For laboratory research use only. Not for human or veterinary use.',
  copyright: BRAND_CONFIG.copyrightText,
};

export const PAYMENT_CHIPS: string[] = [
  'Visa',
  'Mastercard',
  'Interac e-Transfer',
  'Crypto',
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  { product: getProductById('glp-1-s-10mg'), quantity: 1 },
  { product: getProductById('bpc-157-10mg'), quantity: 1 },
];
