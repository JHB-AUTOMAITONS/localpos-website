import type { BlogCategory, BlogPostMeta } from './types'

/**
 * Blog index data: everything needed for lists, cards, menus and SEO, newest first. The article text itself is in
 * blog.ts and only loads on article pages. Each post's own keyword must not duplicate a page's primary keyword.
 */
export const BLOG_META: BlogPostMeta[] = [
  {
    slug: 'retail-billing-software-reduce-billing-errors',
    keyword: 'retail billing software',
    secondary: [
      'billing errors in retail shops',
      'retail billing system',
      'POS billing software',
      'retail sales accuracy',
      'billing mistakes',
      'retail transaction management',
      'sales tracking software',
      'retail sales reports',
      'barcode billing',
      'inventory and billing management',
      'automated billing system',
      'shop billing software',
      'daily sales reconciliation',
      'cashier billing errors',
      'retail store management software'
    ],
    title: 'How Retail Shops Can Reduce Billing Errors and Improve Daily Sales Accuracy with Retail Billing Software',
    seoTitle: 'Retail Billing Software: Reduce Billing Errors in Your Shop',
    seoDescription: 'See how retail billing software helps shops cut billing errors, reconcile daily sales and keep accurate records, with a simple end-of-day checklist for owners.',
    category: 'Billing',
    date: '2026-12-01',
    readingMinutes: 11,
    excerpt: 'The most common billing errors in retail shops, what they cost, and a practical plan to reduce them: better product data, barcode billing, a daily reconciliation routine and retail billing software.',
    tint: 'coral',
    image: {
      src: '/blog/retail-billing-software-reduce-billing-errors.webp',
      alt: 'Shop bill with a wrong item price corrected by retail billing software, plus a day-end check of cash, UPI and card totals',
      title: 'Retail Billing Software: Reduce Billing Errors and Improve Daily Sales Accuracy',
      caption: 'Retail billing software calculates the bill from saved prices and compares daily collections with recorded sales.',
      width: 1600,
      height: 900
    },
    relatedFeatures: [ 'pos-billing-software', 'barcode-billing-software', 'inventory-management-software', 'payment-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'inventory-management-system',
    keyword: 'inventory management system',
    secondary: [
      'inventory management software',
      'inventory control system',
      'stock management system',
      'stock management software',
      'inventory tracking system',
      'stock tracking system',
      'inventory management system for small businesses',
      'inventory management system for retail',
      'inventory management solution',
      'inventory monitoring system',
      'inventory control software',
      'digital inventory management system',
      'inventory management tools'
    ],
    title: 'Inventory Management System: A Complete Guide for Businesses',
    seoTitle: 'Inventory Management System: A Complete Guide for Businesses',
    seoDescription: 'An inventory management system helps Indian businesses track stock, avoid shortages and cut manual work. Learn how it works, key features and how to choose.',
    category: 'Inventory',
    date: '2026-11-25',
    readingMinutes: 13,
    excerpt: 'What an inventory management system is, how it works step by step, the benefits and features that matter, the types, the mistakes to avoid and how to choose the right one for your business.',
    tint: 'brand',
    image: {
      src: '/blog/inventory-management-system.webp',
      alt: 'Inventory management system for tracking and managing business stock',
      title: 'Inventory Management System: A Complete Guide for Businesses',
      caption: 'An inventory management system keeps product and stock records in one place, so quantities can be checked at any time.',
      width: 1600,
      height: 900
    },
    relatedFeatures: [ 'inventory-management-software', 'purchase-management-software', 'barcode-billing-software', 'multi-store-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'inventory-keeping-software',
    keyword: 'inventory keeping software',
    secondary: [
      'inventory management software',
      'stock keeping software',
      'stock management software',
      'inventory tracking software',
      'stock tracking software',
      'inventory control software',
      'inventory software for small businesses',
      'stock management system',
      'inventory management system',
      'inventory record management',
      'inventory tracking system',
      'inventory management software for retail',
      'digital inventory management'
    ],
    title: 'Inventory Keeping Software: A Complete Guide for Businesses',
    seoTitle: 'Inventory Keeping Software: A Complete Guide for Businesses',
    seoDescription: 'Inventory keeping software helps Indian businesses track stock and keep accurate records. Learn how it works, key features and how to choose the right one.',
    category: 'Inventory',
    date: '2026-11-24',
    readingMinutes: 12,
    excerpt: 'What inventory keeping software is, how it records stock in and out step by step, the benefits and features that matter, the mistakes to avoid and how to choose it for your business.',
    tint: 'brand',
    image: {
      src: '/blog/inventory-keeping-software.webp',
      alt: 'Inventory keeping software for tracking and managing business stock',
      title: 'Inventory Keeping Software: A Complete Guide for Businesses',
      caption: 'Inventory keeping software keeps product and stock records in one place, so quantities can be checked at any time.',
      width: 1600,
      height: 900
    },
    relatedFeatures: [ 'inventory-management-software', 'purchase-management-software', 'barcode-billing-software', 'multi-store-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'cloud-stock-management-software',
    keyword: 'cloud stock management software',
    secondary: [
      'cloud inventory management software',
      'cloud based stock management software',
      'cloud inventory software',
      'stock management software',
      'inventory management software',
      'inventory tracking software',
      'stock tracking software',
      'inventory management system',
      'inventory software for small businesses',
      'online stock management software',
      'real time inventory management software',
      'inventory management software for retail businesses'
    ],
    title: 'Cloud Stock Management Software: A Complete Guide for Businesses',
    seoTitle: 'Cloud Stock Management Software: A Complete Business Guide',
    seoDescription: 'Cloud stock management software helps Indian businesses track stock online. Learn how it works, its benefits, key features and how to choose the right one.',
    category: 'Inventory',
    date: '2026-11-20',
    readingMinutes: 12,
    excerpt: 'What cloud stock management software is, how it tracks stock movement step by step, the benefits and features that matter, the mistakes to avoid and how to choose a system for your business.',
    tint: 'brand',
    image: {
      src: '/blog/cloud-stock-management-software.webp',
      alt: 'Cloud stock management software for tracking business inventory',
      title: 'Cloud Stock Management Software: A Complete Guide for Businesses',
      caption: 'Cloud stock management software keeps stock records online, so they can be checked from any connected device.',
      width: 1600,
      height: 900
    },
    relatedFeatures: [ 'inventory-management-software', 'purchase-management-software', 'barcode-billing-software', 'multi-store-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'gst-invoice-billing-software-guide',
    keyword: 'GST invoice billing software',
    secondary: [
      'GST billing software',
      'GST invoice software',
      'GST invoicing software',
      'billing software for small businesses',
      'automated GST billing',
      'GST billing system',
      'invoice management software',
      'digital invoicing software',
      'billing and invoicing software',
      'GST billing software for retail shops'
    ],
    title: 'GST Invoice Billing Software: A Complete Guide for Businesses',
    seoTitle: 'GST Invoice Billing Software: A Complete Guide | LocalPOS',
    seoDescription: 'GST invoice billing software helps Indian businesses create GST invoices faster. Learn how it works, key features, benefits and how to choose the right one.',
    category: 'GST & Compliance',
    date: '2026-11-19',
    readingMinutes: 11,
    excerpt: 'What GST invoice billing software is, how it works step by step, the features to compare, the benefits for small businesses and a checklist for choosing the right one in India.',
    tint: 'gold',
    relatedFeatures: [ 'gst-billing-software', 'pos-billing-software', 'sales-reporting-software', 'customer-management-software-for-small-business', 'inventory-management-software' ]
  },
  {
    slug: 'cloud-based-inventory-software-benefits',
    keyword: 'cloud based inventory software',
    secondary: [
      'cloud inventory management software',
      'cloud based inventory management system',
      'inventory management software',
      'online inventory management software',
      'stock management software',
      'inventory tracking software',
      'real-time inventory management',
      'retail inventory management software',
      'inventory software for small business',
      'cloud-based stock management system',
      'multi-store inventory management',
      'automated inventory management software',
      'cloud based inventory management software',
      'cloud inventory management software for small business',
      'cloud inventory tracking',
      'cloud-based inventory management India'
    ],
    title: 'Cloud Based Inventory Software: Benefits for Small and Growing Businesses',
    seoTitle: 'Cloud Based Inventory Software: Benefits & Features for SMBs',
    seoDescription: 'Cloud based inventory software gives growing businesses real-time stock tracking and multi-store control. See benefits, features, costs and how to choose.',
    category: 'Inventory',
    date: '2026-11-18',
    readingMinutes: 14,
    excerpt: 'What cloud based inventory software is, how it works, ten benefits for small and growing businesses, the features to look for, security, costs, how to implement it and whether it is worth it.',
    tint: 'sky',
    relatedFeatures: [ 'inventory-management-software', 'purchase-management-software', 'multi-store-management-software', 'barcode-billing-software' ]
  },
  {
    slug: 'manual-gst-billing-vs-automated-gst-billing',
    keyword: 'manual GST billing vs automated GST billing',
    secondary: [
      'automated GST billing',
      'GST billing software',
      'GST invoice',
      'CGST and SGST'
    ],
    title: 'Manual GST Billing vs Automated GST Billing: Key Differences',
    seoTitle: 'Manual GST Billing vs Automated GST Billing: Key Differences',
    seoDescription: 'Manual GST billing vs automated GST billing: compare invoices, tax calculation, records and reports, and see when a small business should switch to software.',
    category: 'GST & Compliance',
    date: '2026-11-10',
    readingMinutes: 10,
    excerpt: 'How manual and automated GST billing compare on invoices, tax calculation, records and reports, and the signs that a growing shop should move from a bill book to billing software.',
    tint: 'gold',
    relatedFeatures: [ 'gst-billing-software', 'pos-billing-software', 'inventory-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'how-restaurant-pos-software-simplifies-billing-and-order-management',
    keyword: 'how restaurant POS software simplifies billing',
    secondary: [
      'restaurant POS software',
      'restaurant order management software',
      'POS software for restaurants',
      'restaurant billing system',
      'cafe billing software',
      'restaurant management software'
    ],
    title: 'How Restaurant POS Software Simplifies Billing and Order Management',
    seoTitle: 'How Restaurant POS Software Simplifies Billing & Orders',
    seoDescription: 'See how restaurant POS software simplifies billing and order management: faster GST bills, fewer mistakes, clear payments, and what to check before buying.',
    category: 'Industry Guides',
    date: '2026-11-06',
    readingMinutes: 9,
    excerpt: 'Handwritten slips, calculator mistakes and slow bills cost restaurants time and money. See how restaurant POS software fixes billing and orders, and how to choose one.',
    tint: 'coral',
    relatedFeatures: [ 'pos-billing-software', 'gst-billing-software', 'payment-management-software', 'inventory-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'manual-billing-vs-pos-billing-software',
    keyword: 'manual billing vs POS billing software',
    secondary: [
      'manual billing system',
      'manual billing vs computerized billing',
      'digital billing software',
      'POS software for small business',
      'billing and inventory management software',
      'small business billing software'
    ],
    title: 'Manual Billing vs POS Billing Software: Which Is Better for Small Businesses?',
    seoTitle: 'Manual Billing vs POS Billing Software: Which Is Better?',
    seoDescription: 'Manual billing vs POS billing software: compare speed, GST invoices, stock and reports, see when to switch, and what to check before choosing for your shop.',
    category: 'Billing',
    date: '2026-11-05',
    readingMinutes: 10,
    excerpt: 'A practical comparison for Indian shop owners: how manual billing and POS billing software differ on 12 points, the problems a bill book causes, and when it is time to switch.',
    tint: 'coral',
    relatedFeatures: [ 'pos-billing-software', 'gst-billing-software', 'inventory-management-software', 'barcode-billing-software', 'sales-reporting-software' ]
  },
  {
    slug: 'how-to-choose-the-best-pos-billing-software',
    keyword: 'how to choose the best POS billing software',
    secondary: [
      'POS billing software features',
      'POS software for small business',
      'retail POS software',
      'billing and inventory management software',
      'retail shop management software'
    ],
    title: 'How to Choose the Best POS Billing Software for Your Retail Business',
    seoTitle: 'How to Choose the Best POS Billing Software | LocalPOS',
    seoDescription: 'How to choose the best POS billing software for your retail shop: 10 key features, a buying checklist, common mistakes and questions to ask before a demo.',
    category: 'Billing',
    date: '2026-11-04',
    readingMinutes: 10,
    excerpt: 'A buying guide for Indian retail owners: the ten features that matter, a ten-step checklist, manual billing against POS billing, and the mistakes to avoid before you pick a system.',
    tint: 'brand',
    relatedFeatures: [ 'pos-billing-software', 'gst-billing-software', 'inventory-management-software', 'barcode-billing-software', 'multi-store-management-software' ]
  },
  {
    slug: 'pharmacy-inventory-management',
    keyword: 'pharmacy inventory management',
    secondary: [
      'pharmacy inventory management system',
      'pharmacy stock management',
      'medical store inventory management',
      'medicine stock management',
      'pharmacy inventory software',
      'medicine expiry management',
      'medicine batch tracking',
      'pharmacy stock control',
      'pharmacy inventory management best practices'
    ],
    title: 'Pharmacy Inventory Management: How to Manage Medicine Stock, Expiry Dates and Batches',
    seoTitle: 'Pharmacy Inventory Management: Stock, Expiry and Batches',
    seoDescription: 'Learn pharmacy inventory management: how to control medicine stock, track expiry dates and batches, cut wastage, and choose software for your medical store.',
    category: 'Inventory',
    date: '2026-11-03',
    readingMinutes: 8,
    excerpt: 'How medical stores can control medicine stock, expiry dates and batches: the common problems, practical habits, and what to look for in pharmacy inventory software.',
    tint: 'violet',
    relatedFeatures: [ 'inventory-management-software', 'purchase-management-software', 'gst-billing-software', 'sales-reporting-software' ]
  },
  {
    slug: 'stock-reconciliation-retail-shop',
    keyword: 'stock reconciliation',
    secondary: [ 'inventory reconciliation', 'inventory discrepancy', 'inventory reconciliation process' ],
    title: 'Stock Reconciliation: A Complete Guide for Retail Shops to Identify and Fix Stock Differences',
    seoTitle: 'Stock Reconciliation Guide for Retail Shops | LocalPOS',
    seoDescription: 'Stock reconciliation made simple: learn why stock differences happen, follow a 7-step process to count, compare and fix them, and avoid repeats.',
    category: 'Inventory',
    date: '2026-11-02',
    readingMinutes: 8,
    excerpt: 'Why your system stock and shelf stock disagree, and a seven-step process to count, compare, investigate and correct the difference.',
    tint: 'sky',
    relatedFeatures: [ 'inventory-management-software', 'purchase-management-software', 'barcode-billing-software', 'multi-store-management-software' ]
  },
  {
    slug: 'pharmacy-billing-software-features',
    keyword: 'pharmacy billing software features',
    secondary: [
      'medicine stock management software',
      'pharmacy inventory management software',
      'medical shop GST billing software'
    ],
    title: 'Pharmacy Billing Software Features: What to Check Before You Choose',
    seoTitle: 'Pharmacy Billing Software Features to Check Before You Buy',
    seoDescription: 'Comparing pharmacy billing software features? See what to check for batches, expiry, GST, stock and purchases, plus a demo checklist for medical shop owners.',
    category: 'Billing',
    date: '2026-10-30',
    readingMinutes: 7,
    excerpt: 'A practical checklist for pharmacy and medical shop owners: the billing, batch, expiry, GST and stock features to compare, and how to test them in a demo.',
    tint: 'violet',
    relatedFeatures: [ 'inventory-management-software', 'gst-billing-software', 'purchase-management-software', 'customer-management-software-for-small-business' ]
  },
  {
    slug: 'jewellery-inventory-management-software',
    keyword: 'jewellery inventory management software',
    secondary: [
      'jewellery stock management software',
      'jewellery shop inventory software',
      'jewellery inventory tracking system'
    ],
    title: 'Jewellery Inventory Management Software: A Guide for Retail Jewellers',
    seoTitle: 'Jewellery Inventory Management Software: A Buyer’s Guide',
    seoDescription: 'Choosing jewellery inventory management software? See the features retail jewellers should compare, how to evaluate options, and what to ask before you buy.',
    category: 'Inventory',
    date: '2026-10-28',
    readingMinutes: 6,
    excerpt: 'What jewellery inventory management software does, the features retail jewellers should compare, and how to evaluate a system before you commit.',
    tint: 'gold',
    relatedFeatures: [ 'inventory-management-software', 'barcode-billing-software', 'sales-reporting-software', 'multi-store-management-software' ]
  },
  {
    slug: 'inventory-management-software-malaysia',
    keyword: 'inventory management software malaysia',
    secondary: [
      'stock tracking',
      'low-stock alerts',
      'manual stock tracking',
      'POS billing software'
    ],
    title: 'Inventory Management Software Malaysia: How to Choose the Right One for Your Retail Business',
    seoTitle: 'Inventory Management Software Malaysia: Buyer’s Guide',
    seoDescription: 'Comparing inventory management software Malaysia retailers can use? See the features that matter, manual vs software, and questions to ask first.',
    category: 'Inventory',
    date: '2026-10-22',
    readingMinutes: 6,
    excerpt: 'A buyer’s guide for Malaysian retailers: the stock features to compare, how software differs from manual tracking, and the questions to ask any vendor before you commit.',
    tint: 'sky',
    language: 'en-MY',
    relatedFeatures: [ 'inventory-management-software', 'pos-billing-software', 'purchase-management-software', 'barcode-billing-software' ]
  },
  {
    slug: 'pos-system-sri-lanka',
    keyword: 'POS software in Sri Lanka',
    secondary: [
      'POS software pricing',
      'cloud-based POS',
      'locally installed POS',
      'questions to ask a POS vendor',
      'multi-branch management'
    ],
    title: 'How to Choose POS Software in Sri Lanka: A Business Guide',
    seoTitle: 'How to Choose POS Software in Sri Lanka: A Business Guide',
    seoDescription: 'Choosing POS software in Sri Lanka? Compare billing, stock, reporting, cloud vs local and pricing factors, then use our checklist to pick the right fit.',
    category: 'Billing',
    date: '2026-10-21',
    readingMinutes: 9,
    excerpt: 'An independent guide for Sri Lankan retailers, supermarkets and restaurants: the features to compare, what drives POS pricing, cloud versus local software, and questions to ask any vendor.',
    tint: 'brand',
    /** The URL was set before this post moved to an informational keyword, so the URL-keyword check does not apply. */
    keepUrl: true,
    language: 'en',
    relatedFeatures: [ 'pos-billing-software', 'inventory-management-software', 'barcode-billing-software', 'sales-reporting-software', 'multi-store-management-software' ]
  },
  {
    slug: 'best-billing-software-for-small-business',
    keyword: 'best billing software for small business',
    secondary: [
      'best billing software for small business in India',
      'billing software features for small businesses',
      'billing software comparison for small businesses',
      'billing software pricing',
      'billing software selection checklist'
    ],
    title: 'Best Billing Software for Small Business: How to Choose the Right Solution in India',
    seoTitle: 'Best Billing Software for Small Business in India | LocalPOS',
    seoDescription: 'Comparing the best billing software for small business in India? See the must-have features, how to judge pricing, and mistakes to avoid before you choose.',
    category: 'Billing',
    date: '2026-10-16',
    readingMinutes: 7,
    excerpt: 'A practical guide to choosing the best billing software for small business in India: the features to compare, how pricing works, and mistakes to avoid before you commit.',
    tint: 'brand',
    relatedFeatures: [ 'pos-billing-software', 'gst-billing-software', 'inventory-management-software', 'sales-reporting-software' ]
  },
  {
    slug: 'how-to-choose-a-billing-system-for-a-small-shop',
    keyword: 'how to choose a billing system for a small shop',
    secondary: [
      'billing system for small shop',
      'shop billing checklist',
      'questions to ask before buying a billing system'
    ],
    title: 'How to Choose a Billing System for a Small Shop: A Practical Checklist',
    seoTitle: 'How to Choose a Billing System for a Small Shop | LocalPOS',
    seoDescription: 'Learn how to choose a billing system for a small shop with a plain checklist covering speed, GST, stock, support and cost, plus questions to ask first.',
    category: 'Billing',
    date: '2026-10-02',
    readingMinutes: 4,
    excerpt: 'A plain-English checklist for shop owners comparing billing systems: what to test at the counter, what to ask about GST and stock, and what to watch for in the price.',
    tint: 'brand',
    relatedFeatures: [ 'pos-billing-software', 'gst-billing-software', 'inventory-management-software' ]
  },
  {
    slug: 'gst-invoice-format-in-india',
    keyword: 'GST invoice format in India',
    secondary: [
      'tax invoice requirements',
      'what to include in a GST invoice',
      'GST invoice fields',
      'bill of supply'
    ],
    title: 'GST Invoice Format in India: What a Tax Invoice Must Include',
    seoTitle: 'GST Invoice Format in India: What to Include | LocalPOS',
    seoDescription: 'A plain guide to the GST invoice format in India: the details a tax invoice usually needs, how B2B and B2C invoices differ, and common mistakes to avoid.',
    category: 'GST & Compliance',
    date: '2026-09-24',
    readingMinutes: 4,
    excerpt: 'The details a GST tax invoice usually carries, how B2B and B2C invoices differ, how the CGST, SGST and IGST split works, and the mistakes that cause trouble later.',
    tint: 'gold',
    relatedFeatures: [ 'gst-billing-software', 'pos-billing-software', 'sales-reporting-software' ]
  },
  {
    slug: 'how-a-barcode-system-works-in-a-retail-shop',
    keyword: 'how a barcode system works in a retail shop',
    secondary: [ 'barcode labels for retail', 'barcode scanner setup', 'barcodes for loose items', 'EAN-13 barcode' ],
    title: 'How a Barcode System Works in a Retail Shop (and How to Set One Up)',
    seoTitle: 'How a Barcode System Works in a Retail Shop | LocalPOS',
    seoDescription: 'See how a barcode system works in a retail shop, from scanner to bill to stock count, and follow a simple six-step plan to set one up in your own store.',
    category: 'Retail Tips',
    date: '2026-09-16',
    readingMinutes: 3,
    excerpt: 'What really happens when you scan an item, which kinds of barcodes a shop uses, and a six-step plan for labelling your items and getting a scanner working at the counter.',
    tint: 'violet',
    relatedFeatures: [ 'barcode-billing-software', 'pos-billing-software', 'inventory-management-software' ]
  },
  {
    slug: 'how-to-reduce-dead-stock-in-a-retail-shop',
    keyword: 'how to reduce dead stock in a retail shop',
    secondary: [ 'dead stock', 'slow moving stock', 'clear old stock', 'overstocking' ],
    title: 'How to Reduce Dead Stock in a Retail Shop and Free Up Your Cash',
    seoTitle: 'How to Reduce Dead Stock in a Retail Shop | LocalPOS',
    seoDescription: 'Learn how to reduce dead stock in a retail shop: find items that stopped selling, clear them with sensible offers, and stop buying more of what does not move.',
    category: 'Inventory',
    date: '2026-09-08',
    readingMinutes: 3,
    excerpt: 'Dead stock is cash you have already spent, sitting on a shelf. Find it, work out why it stopped selling, clear it in stages, and set simple rules so it does not build up again.',
    tint: 'sky',
    relatedFeatures: [ 'inventory-management-software', 'sales-reporting-software', 'purchase-management-software' ]
  },
  {
    slug: 'moving-from-a-stock-register-to-software',
    keyword: 'moving from a stock register to software',
    secondary: [ 'stock register to computer', 'digitise shop stock', 'bulk item entry', 'opening stock count' ],
    title: 'Moving from a Stock Register to Software: A Step-by-Step Plan',
    seoTitle: 'Moving from a Stock Register to Software | LocalPOS',
    seoDescription: 'A step-by-step plan for moving from a stock register to software: clean your item list, count the shelf, run both systems side by side, then switch.',
    category: 'Retail Tips',
    date: '2026-08-31',
    readingMinutes: 3,
    excerpt: 'The stock register has served you well, but it cannot answer questions. Here is a five-step plan for counting your stock, loading your items and switching over without a messy week.',
    tint: 'coral',
    relatedFeatures: [ 'inventory-management-software', 'barcode-billing-software', 'purchase-management-software' ]
  },
  {
    slug: 'how-to-track-medicine-expiry-in-a-pharmacy',
    keyword: 'how to track medicine expiry in a pharmacy',
    secondary: [
      'medicine expiry tracking',
      'near expiry stock',
      'first expiry first out',
      'batch wise stock for pharmacy'
    ],
    title: 'How to Track Medicine Expiry in a Pharmacy: A Practical Weekly Routine',
    seoTitle: 'How to Track Medicine Expiry in a Pharmacy | LocalPOS',
    seoDescription: 'Learn how to track medicine expiry in a pharmacy with batch records, first-expiry-first-out selling and a weekly check, so fewer strips expire on your shelf.',
    category: 'Industry Guides',
    date: '2026-08-24',
    readingMinutes: 4,
    excerpt: 'Expiry losses build up quietly when batches get mixed on the shelf. Keep batch records from day one, sell the earliest expiry first and run a short weekly check.',
    tint: 'violet',
    relatedFeatures: [
      'inventory-management-software',
      'purchase-management-software',
      'customer-management-software-for-small-business'
    ]
  },
  {
    slug: 'how-to-speed-up-table-service-in-a-restaurant',
    keyword: 'how to speed up table service in a restaurant',
    secondary: [
      'restaurant table turnaround',
      'faster restaurant billing',
      'kitchen order ticket',
      'split bills in a restaurant'
    ],
    title: 'How to Speed Up Table Service in a Restaurant, from Order to Bill',
    seoTitle: 'How to Speed Up Table Service in a Restaurant | LocalPOS',
    seoDescription: 'See how to speed up table service in a restaurant: fix slow order taking, kitchen hand-offs and billing delays with simple habits that hold up in a busy rush.',
    category: 'Industry Guides',
    date: '2026-08-18',
    readingMinutes: 3,
    excerpt: 'Most restaurant delays come from a few predictable places. Follow a guest from seating to payment and fix order taking, kitchen hand-offs and billing one at a time.',
    tint: 'coral',
    relatedFeatures: [ 'pos-billing-software', 'gst-billing-software', 'payment-management-software' ]
  },
  {
    slug: 'how-to-collect-pending-payments-from-customers',
    keyword: 'how to collect pending payments from customers',
    secondary: [ 'udhaar management', 'customer credit in a shop', 'payment reminder message', 'outstanding dues' ],
    title: 'How to Collect Pending Payments from Customers Without Losing Them',
    seoTitle: 'How to Collect Pending Payments from Customers | LocalPOS',
    seoDescription: 'Learn how to collect pending payments from customers politely: set credit rules, track dues by age, send friendly reminders and keep your regular customers.',
    category: 'Billing',
    date: '2026-08-11',
    readingMinutes: 4,
    excerpt: 'Credit keeps loyal customers coming back, but unpaid dues pile up fast. Set clear rules, record every rupee on a bill, and follow up early and kindly.',
    tint: 'gold',
    relatedFeatures: [
      'payment-management-software',
      'customer-management-software-for-small-business',
      'sales-management-software'
    ]
  },
  {
    slug: 'how-to-manage-stock-across-multiple-shop-branches',
    keyword: 'how to manage stock across multiple shop branches',
    secondary: [ 'stock transfer between branches', 'branch wise stock', 'multi branch inventory', 'master item list' ],
    title: 'How to Manage Stock Across Multiple Shop Branches Without Confusion',
    seoTitle: 'How to Manage Stock Across Multiple Shop Branches | LocalPOS',
    seoDescription: 'See how to manage stock across multiple shop branches: one master item list, branch-wise counts, tracked transfers and simple reorder rules.',
    category: 'Inventory',
    date: '2026-08-04',
    readingMinutes: 3,
    excerpt: 'The second shop is where stock problems multiply. Use one master item list, count each branch separately, move goods with a proper transfer record and set reorder levels branch by branch.',
    tint: 'sky',
    relatedFeatures: [ 'multi-store-management-software', 'inventory-management-software', 'purchase-management-software' ]
  }
]

export const BLOG_CATEGORIES: BlogCategory[] = [ 'Billing', 'GST & Compliance', 'Inventory', 'Retail Tips', 'Industry Guides' ]
