import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import WhatsAppFAB from '@/components/layout/WhatsAppFAB'
import ScrollHandler from '@/components/layout/ScrollHandler'

/**
 * Public Layout
 * Wraps all visitor-facing pages
 * Includes: Navigation + Footer + WhatsApp FAB + Scroll Handler
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navigation />
      <ScrollHandler />
      <main>{children}</main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}