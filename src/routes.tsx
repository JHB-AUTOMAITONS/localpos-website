import { lazy, type ComponentType } from 'react'
import { matchRoutes, useRoutes, type RouteObject } from 'react-router'
import { SiteLayout } from '@/components/layout/SiteLayout'

type PageModule = { default: ComponentType }
type Loader = () => Promise<PageModule>

interface PageDef {
  /** React Router path without leading/trailing slash ('' for home). */
  path: string
  load: Loader
}

/**
 * URL structure from the approved SEO document. Every page is code-split, so a visitor only
 * downloads the mockups and demos for the page they open.
 */
const pages: PageDef[] = [
  { path: '', load: () => import('@/pages/HomePage') },

  // Features
  { path: 'features/pos-billing-software', load: () => import('@/pages/features/PosBillingPage') },
  { path: 'features/gst-billing-software', load: () => import('@/pages/features/GstBillingPage') },
  { path: 'features/inventory-management-software', load: () => import('@/pages/features/InventoryPage') },
  { path: 'features/barcode-billing-software', load: () => import('@/pages/features/BarcodeBillingPage') },
  { path: 'features/purchase-management-software', load: () => import('@/pages/features/PurchaseManagementPage') },
  { path: 'features/sales-management-software', load: () => import('@/pages/features/SalesManagementPage') },
  { path: 'features/customer-management-software-for-small-business', load: () => import('@/pages/features/CustomerManagementPage') },
  { path: 'features/payment-management-software', load: () => import('@/pages/features/PaymentManagementPage') },
  { path: 'features/sales-reporting-software', load: () => import('@/pages/features/SalesReportingPage') },
  { path: 'features/multi-store-management-software', load: () => import('@/pages/features/MultiStorePage') },

  // Solutions
  { path: 'solutions/retail-billing-software', load: () => import('@/pages/solutions/RetailPage') },
  { path: 'solutions/restaurant-billing-software', load: () => import('@/pages/solutions/RestaurantPage') },
  { path: 'solutions/jewellery-billing-software', load: () => import('@/pages/solutions/JewelleryPage') },
  { path: 'solutions/supermarket-billing-software', load: () => import('@/pages/solutions/SupermarketPage') },
  { path: 'solutions/medical-store-billing-software', load: () => import('@/pages/solutions/MedicalStorePage') },

  // Country landing pages (one template, content in data/countries.ts)
  { path: 'pos-system-sri-lanka', load: () => import('@/pages/CountryPage') },
  { path: 'pos-system-singapore', load: () => import('@/pages/CountryPage') },
  { path: 'pos-system-south-africa', load: () => import('@/pages/CountryPage') },
  { path: 'pos-system-malaysia', load: () => import('@/pages/CountryPage') },
  { path: 'pos-system-nigeria', load: () => import('@/pages/CountryPage') },

  // City landing pages (one template, content in data/locations.ts)
  { path: 'billing-software-in-salem', load: () => import('@/pages/LocationPage') },

  // Free tools (listed in data/resourceMeta.ts)
  { path: 'gst-calculator', load: () => import('@/pages/tools/GstCalculatorPage') },
  { path: 'invoice-generator', load: () => import('@/pages/tools/InvoiceGeneratorPage') },
  { path: 'quotation-maker', load: () => import('@/pages/tools/QuotationMakerPage') },
  { path: 'proforma-invoice-generator', load: () => import('@/pages/tools/ProformaInvoiceGeneratorPage') },
  { path: 'purchase-order-generator', load: () => import('@/pages/tools/PurchaseOrderGeneratorPage') },
  { path: 'receipt-maker', load: () => import('@/pages/tools/ReceiptMakerPage') },
  { path: 'qr-code-generator', load: () => import('@/pages/tools/QrCodeGeneratorPage') },
  { path: 'barcode-generator', load: () => import('@/pages/tools/BarcodeGeneratorPage') },
  { path: 'qr-code-scanner', load: () => import('@/pages/tools/QrCodeScannerPage') },
  { path: 'barcode-scanner', load: () => import('@/pages/tools/BarcodeScannerPage') },
  { path: 'logo-maker', load: () => import('@/pages/tools/LogoMakerPage') },

  // Business formats (listed in data/resourceMeta.ts)
  { path: 'invoice-formats', load: () => import('@/pages/formats/InvoiceFormatsPage') },
  { path: 'quotation-format', load: () => import('@/pages/formats/QuotationFormatPage') },
  { path: 'balance-sheet-format', load: () => import('@/pages/formats/BalanceSheetFormatPage') },
  { path: 'bill-book-format', load: () => import('@/pages/formats/BillBookFormatPage') },
  { path: 'receipt-format', load: () => import('@/pages/formats/ReceiptFormatPage') },
  { path: 'credit-note-format', load: () => import('@/pages/formats/CreditNoteFormatPage') },
  { path: 'debit-note-format', load: () => import('@/pages/formats/DebitNoteFormatPage') },
  { path: 'sales-report-format', load: () => import('@/pages/formats/SalesReportFormatPage') },
  { path: 'estimate-format', load: () => import('@/pages/formats/EstimateFormatPage') },
  { path: 'delivery-challan-format', load: () => import('@/pages/formats/DeliveryChallanFormatPage') },
  { path: 'work-order-format', load: () => import('@/pages/formats/WorkOrderFormatPage') },
  { path: 'income-statement-format', load: () => import('@/pages/formats/IncomeStatementFormatPage') },

  // Other pages
  { path: 'pricing', load: () => import('@/pages/PricingPage') },
  { path: 'book-a-demo', load: () => import('@/pages/BookDemoPage') },
  { path: 'blog', load: () => import('@/pages/BlogPage') },
  { path: 'blog/:slug', load: () => import('@/pages/BlogPostPage') },
  { path: 'about-us', load: () => import('@/pages/AboutPage') },
  { path: 'contact-us', load: () => import('@/pages/ContactPage') },
  { path: 'privacy-policy', load: () => import('@/pages/LegalPage') },
  { path: 'delete-account', load: () => import('@/pages/LegalPage') },
  { path: 'terms-and-conditions', load: () => import('@/pages/LegalPage') },
  { path: 'refund-policy', load: () => import('@/pages/LegalPage') },

  { path: '*', load: () => import('@/pages/NotFoundPage') },
]

function toRoute(def: PageDef): RouteObject {
  const Page = lazy(def.load)
  const element = <Page />
  const handle = { load: def.load }
  if (def.path === '') return { index: true, element, handle }
  return { path: def.path, element, handle }
}

export const routeObjects: RouteObject[] = [{ element: <SiteLayout />, children: pages.map(toRoute) }]

/** Resolve a URL's page chunk ahead of hydration so the first client render matches the server HTML. */
export async function preloadRoute(pathname: string): Promise<void> {
  const matches = matchRoutes(routeObjects, pathname)
  const load = matches?.at(-1)?.route.handle?.load as Loader | undefined
  if (load) await load()
}

export function AppRoutes() {
  return useRoutes(routeObjects)
}

/**
 * Warm the next page's code as soon as someone hovers, focuses or touches an internal link,
 * so the click usually lands on an already-loaded chunk. Returns a cleanup function.
 */
export function enableLinkPrefetch(): () => void {
  const seen = new Set<string>()
  const warm = (e: Event) => {
    const link = (e.target as Element | null)?.closest?.('a[href^="/"]') as HTMLAnchorElement | null
    if (!link || link.target === '_blank') return
    const { pathname } = new URL(link.href, window.location.href)
    if (seen.has(pathname)) return
    seen.add(pathname)
    void preloadRoute(pathname)
  }
  const events = ['pointerover', 'focusin', 'touchstart'] as const
  events.forEach((ev) => document.addEventListener(ev, warm, { passive: true }))
  return () => events.forEach((ev) => document.removeEventListener(ev, warm))
}
