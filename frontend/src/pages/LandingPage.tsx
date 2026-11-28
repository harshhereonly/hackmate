import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { KageLandingPage } from '@designcodeio/threeui'
import '@designcodeio/threeui/style.css'
import { useDocumentTitle } from '../hooks/misc'

/**
 * Home page: ThreeUI's KageLandingPage (MIT, @designcodeio/threeui). It renders
 * public/landing-pages/kage.html in a sandboxed iframe. That copy keeps the
 * original scene, animation and assets; only its text was rewritten for
 * HackMate. The original is in node_modules/@designcodeio/threeui.
 *
 * The sandbox cannot navigate this window, so the page posts
 * { type: 'hackmate-navigate', path } for its call-to-action links.
 */
export default function LandingPage() {
  useDocumentTitle(undefined)
  const navigate = useNavigate()

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      const data = event.data as { type?: unknown; path?: unknown } | null
      if (data?.type !== 'hackmate-navigate' || typeof data.path !== 'string') return
      // Internal paths only: no protocol-relative or external URLs.
      if (!data.path.startsWith('/') || data.path.startsWith('//')) return
      navigate(data.path)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [navigate])

  return (
    <div className="shader-frame h-[calc(100dvh-4rem)] w-full">
      <KageLandingPage
        headingFont="onest"
        bodyFont="onest"
        headingWeight="400"
        bodyWeight="300"
        primaryColor="#e0231c"
        headingSize={46}
        bodySize={17}
        headingLetterSpacing={-0.012}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}
