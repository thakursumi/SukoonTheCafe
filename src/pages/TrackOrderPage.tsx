import { isExternalHttpsUrl } from '../lib/urls'
import { PageShell } from '../components/layout/PageShell'
import { ExternalLink } from '../components/ui/TextLink'

export default function TrackOrderPage({ url }: { url?: string }) {
  const external = isExternalHttpsUrl(url)
  return (
    <PageShell title="Order tracking">
      <p className="reading">Have your order ID and billing email from the order confirmation handy.</p>
      {external ? (
        <ExternalLink href={url}>Open the order tracker</ExternalLink>
      ) : (
        <p className="reading">Use the tracking link in your order confirmation.</p>
      )}
    </PageShell>
  )
}
