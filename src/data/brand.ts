const BRAND_NAME = 'Your Brand';
const BRAND_DOMAIN = 'yourbrand.com';

export interface BrandConfig {
  brandName: string;
  logoText: string;
  domain: string;
  supportEmail: string;
  lotPrefix: string;
  vialImage: string;
  siteTitle: string;
  copyrightText: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: BRAND_NAME,
  logoText: 'YOUR LOGO',
  domain: BRAND_DOMAIN,
  supportEmail: `support@${BRAND_DOMAIN}`,
  lotPrefix: 'YB',
  vialImage: '/assets/images/vial-unlabeled.png',
  siteTitle: `${BRAND_NAME} — Lab-Verified Research Peptides`,
  copyrightText: `© 2026 ${BRAND_NAME} · ${BRAND_DOMAIN} is our only website.`,
};
