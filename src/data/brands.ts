// Placeholder/demo listings used to show how the "Find a franchise" grid and
// individual brand pages look before real brand inventory is loaded in.
// Each one gets its own static page at /franchise/<slug>/ with figures that
// match its card — nothing here is a real, live franchise offer.
export interface SampleBrand {
  slug: string;
  name: string;
  cat: string;
  desc: string;
  lo: number;
  hi: number;
  inv: string;
  fee: string;
  sz: string;
  size: string;
  where: string;
}

export const sampleBrands: SampleBrand[] = [
  { slug: 'sample-brand-a', name: 'Sample Brand A', cat: 'Food & Beverage', desc: 'Quick-service café with a compact menu and a small counter format.', lo: 10, hi: 15, inv: '₹10 – 15 lakh', fee: '₹2 lakh', sz: '200', size: '200 – 500 sq ft', where: 'Pan-India' },
  { slug: 'sample-brand-b', name: 'Sample Brand B', cat: 'Retail', desc: 'Lifestyle accessories store for high streets and malls.', lo: 20, hi: 30, inv: '₹20 – 30 lakh', fee: '₹3.2 lakh', sz: '500', size: '500 – 1,000 sq ft', where: 'Delhi NCR, Maharashtra' },
  { slug: 'sample-brand-c', name: 'Sample Brand C', cat: 'Education', desc: 'After-school learning centre for primary grades.', lo: 8, hi: 12, inv: '₹8 – 12 lakh', fee: '₹1.5 lakh', sz: '500', size: '500 – 1,000 sq ft', where: 'Pan-India' },
  { slug: 'sample-brand-d', name: 'Sample Brand D', cat: 'Health & Wellness', desc: 'Diagnostics and wellness clinic run with a partner doctor.', lo: 25, hi: 40, inv: '₹25 – 40 lakh', fee: '₹5 lakh', sz: '500', size: '500 – 1,000 sq ft', where: 'Karnataka, Maharashtra' },
  { slug: 'sample-brand-e', name: 'Sample Brand E', cat: 'Services', desc: 'Home-services booking brand run from a small office.', lo: 5, hi: 8, inv: '₹5 – 8 lakh', fee: '₹1 lakh', sz: 'u200', size: 'Under 200 sq ft', where: 'Pan-India' },
  { slug: 'sample-brand-f', name: 'Sample Brand F', cat: 'Fitness', desc: 'Neighbourhood gym with strength and group-class zones.', lo: 35, hi: 100, inv: '₹35 lakh – 1 crore', fee: '₹7.5 lakh', sz: '1000', size: 'Above 1,000 sq ft', where: 'Delhi NCR, Karnataka' },
  { slug: 'sample-brand-g', name: 'Sample Brand G', cat: 'Food & Beverage', desc: 'Street-food kiosk with a short, fast menu.', lo: 4, hi: 7, inv: '₹4 – 7 lakh', fee: '₹1 lakh', sz: 'u200', size: 'Under 200 sq ft', where: 'Pan-India' },
  { slug: 'sample-brand-h', name: 'Sample Brand H', cat: 'Retail', desc: 'Large-format home and furniture showroom.', lo: 50, hi: 80, inv: '₹50 – 80 lakh', fee: '₹6 lakh', sz: '1000', size: 'Above 1,000 sq ft', where: 'Maharashtra' },
  { slug: 'sample-brand-i', name: 'Sample Brand I', cat: 'Education', desc: 'Skill-training institute for job-ready courses.', lo: 15, hi: 22, inv: '₹15 – 22 lakh', fee: '₹2.4 lakh', sz: '200', size: '200 – 500 sq ft', where: 'Karnataka' },
  { slug: 'sample-brand-j', name: 'Sample Brand J', cat: 'Health & Wellness', desc: 'Pharmacy and wellness store with a loyalty programme.', lo: 18, hi: 28, inv: '₹18 – 28 lakh', fee: '₹3.5 lakh', sz: '200', size: '200 – 500 sq ft', where: 'Delhi NCR, Maharashtra' },
  { slug: 'sample-brand-k', name: 'Sample Brand K', cat: 'Services', desc: 'Laundry and dry-cleaning outlets with home pickup.', lo: 12, hi: 18, inv: '₹12 – 18 lakh', fee: '₹2.2 lakh', sz: '200', size: '200 – 500 sq ft', where: 'Delhi NCR' },
  { slug: 'sample-brand-l', name: 'Sample Brand L', cat: 'Fitness', desc: 'Yoga and wellness studio for city neighbourhoods.', lo: 9, hi: 14, inv: '₹9 – 14 lakh', fee: '₹2.8 lakh', sz: '500', size: '500 – 1,000 sq ft', where: 'Karnataka, Maharashtra' },
];

export function findSampleBrand(slug: string): SampleBrand | undefined {
  return sampleBrands.find((b) => b.slug === slug);
}
