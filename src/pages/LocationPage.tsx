import { useLocation } from 'react-router'
import { getLocation } from '@/data/locations'
import { LOCATION_META } from '@/data/locationMeta'
import { CountryBody } from './CountryPage'
import NotFoundPage from './NotFoundPage'

/** City landing pages (Locations menu). Same template as the country pages; copy comes from data/locations.ts. */
export default function LocationPage() {
  const { pathname } = useLocation()
  const meta = LOCATION_META.find((l) => l.path === (pathname.endsWith('/') ? pathname : `${pathname}/`))
  const c = meta ? getLocation(meta.slug) : undefined
  if (!meta || !c) return <NotFoundPage />
  return <CountryBody c={c} path={meta.path} labels={{ crumb: `Billing software in ${meta.name}`, eyebrow: `Locations · ${meta.name}`, softwareName: 'LocalPOS billing software' }} />
}
