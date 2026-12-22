import { MONTHLY_PRICE, YEARLY_PRICE } from './pricing'
import type { CountryContent } from './types'

/**
 * City landing pages. They use the same content shape as the country pages (CountryContent), so one template renders both.
 * The keywords come from keyword research for Salem, Tamil Nadu. Every claim about LocalPOS is taken from the product pages
 * on this site (features.ts, solutions.ts, pricing.ts). No Salem customers, offices, partners or local support are claimed:
 * the "local fit" section lists what to confirm on a demo instead.
 */
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

const CONTENT: Record<string, CountryContent> = {
  'billing-software-in-salem': {
    slug: 'billing-software-in-salem',
    primary: 'billing software in Salem',
    secondary: ['GST billing software in Salem', 'POS software in Salem', 'retail billing software in Salem', 'inventory management software'],
    seoTitle: 'Billing Software in Salem: GST POS & Stock | LocalPOS',
    seoDescription:
      'Looking for billing software in Salem? LocalPOS gives shops, wholesalers and restaurants GST invoices, barcode billing, stock and reports. Book a free demo.',
    h1: 'Billing Software in Salem for Shops, Retail and Wholesale',
    intro:
      'LocalPOS is billing software in Salem shops, wholesalers, jewellers and restaurants can use to make GST invoices, track stock and see the day’s sales in one place. Whether you trade around Hasthampatti, Fairlands, Shevapet or Five Roads, the aim is the same: faster bills, correct tax and a stock count you can trust.',
    tint: 'brand',
    points: ['GST invoices with HSN and tax split', 'Barcode billing and live stock', 'Customer dues and daily sales'],
    visual: 'pos',
    visualAlt: 'LocalPOS billing screen with an item grid, a live bill and payment buttons, shown with sample data',
    challengesTitle: 'Where a busy Salem shop loses time and money',
    challengesLead: 'Most billing problems are small and repeat all day. Billing software is meant to take the repeated part off your hands.',
    challenges: [
      { title: 'Hand-written bills and wrong GST', body: 'Working out CGST, SGST or IGST by hand at the counter is slow, and one wrong rate means a correction later.' },
      { title: 'Stock in a register or Excel sheet', body: 'You learn an item is finished when a customer asks for it, not when it was time to reorder.' },
      { title: 'Credit customers on loose paper', body: 'Traders who sell on credit end up with dues scattered across notebooks, so nobody is sure who owes what.' },
      { title: 'Month-end tax work in a rush', body: 'Collecting bills, rates and totals for your accountant takes days when the records are not in one place.' },
    ],
    featuresTitle: 'GST billing software in Salem: features for your shop',
    featuresLead: 'The parts of LocalPOS that matter most at a counter, based on what the product pages describe today.',
    featuresVariant: 'cards',
    features: [
      { icon: 'cart', title: 'GST invoices in a few taps', body: 'Add your GSTIN once. Each item carries its GST rate and HSN code, and the bill splits tax into CGST and SGST, or IGST.' },
      { icon: 'barcode', title: 'Barcode billing and labels', body: 'Scan items into a bill with a common USB or Bluetooth scanner, and print labels for items that have no barcode.' },
      { icon: 'boxes', title: 'Stock that updates itself', body: 'As inventory management software, every sale reduces stock straight away, and low-stock alerts show what to reorder before it runs out.' },
      { icon: 'users', title: 'Customer dues in one place', body: 'See each customer’s bills, part payments and pending balance instead of searching a notebook.' },
      { icon: 'chart', title: 'Reports and tax summaries', body: 'Check today’s sales, best sellers, tax collected by rate and HSN-wise sales that your accountant can work from.' },
      { icon: 'store', title: 'Ready for a second branch', body: 'If you open another outlet, one login can switch between stores and keep stock for each.' },
    ],
    useCasesTitle: 'Billing software in Salem for every kind of shop',
    useCasesLead: 'The same product, used differently depending on what you sell.',
    useCases: [
      { title: 'Retail, grocery and general stores', body: 'Looking for retail billing software in Salem? Fast item search and barcode scanning keep the line moving, and stock follows every sale. See [retail billing software](/solutions/retail-billing-software/).' },
      { title: 'Supermarkets', body: 'Several counters can bill at once against the same stock, and each cashier closes with a summary that matches the drawer. Read about [supermarket billing](/solutions/supermarket-billing-software/).' },
      { title: 'Jewellery and silver', body: 'Bill each piece with its weight, purity and making charges on an itemised invoice. See [jewellery billing software](/solutions/jewellery-billing-software/).' },
      { title: 'Medical stores', body: 'Keep stock by batch and expiry and bill with GST in one step. See [medical store billing](/solutions/medical-store-billing-software/).' },
      { title: 'Restaurants and cafés', body: 'Orders are taken table by table, sent to the kitchen, and the bill can be split between guests. See [restaurant billing](/solutions/restaurant-billing-software/).' },
      { title: 'Wholesalers and traders', body: 'Quotations that turn into invoices, price lists for retail and wholesale buyers, supplier purchases and customer dues sit in one system.' },
    ],
    spotlight: {
      eyebrow: 'Salem trades',
      title: 'Built around how Salem trades bill',
      lead: 'Salem is known for steel, textiles, silver jewellery, sago and mangoes. Whatever you trade, these are the jobs billing software should take off your day:',
      items: [
        { title: 'Textile and garment shops', body: 'Many items with different rates and sizes. Search by name or scan a barcode, and keep stock per item so you know what to reorder.' },
        { title: 'Silver and jewellery', body: 'Itemised invoices with weight and making charges, and every piece kept on record.' },
        { title: 'Steel, hardware and building materials', body: 'Bill by quantity with the right GST rate, keep supplier purchases beside sales, and track customers who buy on credit.' },
        { title: 'Sago, food and seasonal wholesale', body: 'Retail and wholesale price lists for the same item, and a clear view of stock when demand peaks.' },
      ],
    },
    stepsTitle: 'From first call to first bill',
    steps: [
      { title: 'Book a demo', body: 'Tell us what you sell and how you bill today. We walk through billing, stock and reports using your kind of business.' },
      { title: 'Add your items', body: 'Create items one by one or in bulk, with prices, GST rates, HSN codes and opening stock.' },
      { title: 'Set up the counter', body: 'Connect a barcode scanner or receipt printer if you use them.' },
      { title: 'Start billing', body: 'Reports build from your bills, so there is nothing extra to enter.' },
    ],
    localFit: {
      title: 'Before you decide: confirm the Salem details',
      lead: 'LocalPOS is built for Indian businesses, with GST and rupee formatting in the product. These local points are not promised on this page, so please ask us on a demo:',
      items: [
        'Whether an on-site demo or set-up visit in Salem is possible for your shop.',
        'Which languages are available for support and training.',
        'How your existing item list from Excel or another software can be loaded.',
        'Which printers and barcode scanners you already own will work at your counter.',
      ],
    },
    faqTitle: 'Questions about billing software in Salem',
    faqs: [
      { q: 'What is the best billing software in Salem for a small shop?', a: 'It depends on what you sell and how many people bill. Look for GST invoices, barcode billing, live stock and customer dues, then test it with your own items. LocalPOS offers all of these, and you can book a free demo to try it with your products.' },
      { q: 'How much does LocalPOS cost?', a: `LocalPOS has one plan at ${inr(MONTHLY_PRICE)} a month, or ${inr(YEARLY_PRICE)} a year. See the pricing page for what is included.` },
      { q: 'Does LocalPOS create GST invoices?', a: 'Yes. Invoices carry your GSTIN, each item’s HSN code and the tax split. Same-state sales show CGST and SGST, other-state sales show IGST, and reports show tax by rate. Confirm your own filing needs with your accountant.' },
      { q: 'Can I use barcode scanners and a receipt printer?', a: 'Yes. USB and Bluetooth barcode scanners that scan into a text box can scan into a bill, and you can print labels for items without a barcode. A computer or tablet is enough to begin.' },
      { q: 'Is LocalPOS POS software in Salem or only billing?', a: 'Both. It is POS software in Salem shops can use at the counter, with billing, stock, customers, purchases and reports behind it.' },
      { q: 'Can I use LocalPOS for more than one shop in Salem?', a: 'Yes. Multi-store management lets one login switch between outlets, keep stock for each, transfer stock between them and see store-wise or combined reports.' },
      { q: 'Does LocalPOS have a local office or on-site support in Salem?', a: 'This page does not claim one. Ask the team on a demo whether an on-site set-up is possible and which support languages and hours are available.' },
    ],
    relatedFeatures: ['gst-billing-software', 'pos-billing-software', 'inventory-management-software', 'barcode-billing-software'],
    ctaTitle: 'See LocalPOS with your own items',
    ctaText: 'Book a free demo and bring your item list and your questions about GST, stock and set-up in Salem.',
  },
}

export const getLocation = (slug: string): CountryContent | undefined => CONTENT[slug]
export const LOCATION_CONTENT: CountryContent[] = Object.values(CONTENT)
