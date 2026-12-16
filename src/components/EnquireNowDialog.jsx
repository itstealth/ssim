'use client'

import { useEffect } from 'react'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'

export default function EnquireNowDialog({ open, onOpenChange }) {
  useEffect(() => {
    if (!open) return
    const scriptSrc = 'https://widgets.nopaperforms.com/emwgts.js'
    let retryTimer
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`)

    if (!existingScript) {
      const script = document.createElement('script')
      script.type = 'text/javascript'
      script.async = true
      script.src = scriptSrc
      document.body.appendChild(script)
    }

    const timer = setTimeout(() => {
      if (typeof window.cIframe === 'function') {
        window.cIframe()
      } else {
        retryTimer = setInterval(() => {
          if (typeof window.cIframe === 'function') {
            window.cIframe()
            clearInterval(retryTimer)
          }
        }, 200)
      }
    }, 100)

    return () => {
      clearTimeout(timer)
      if (retryTimer) clearInterval(retryTimer)
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="h-[630px] max-h-[85dvh] w-[94vw] max-w-[420px] overflow-hidden rounded-xl border-none bg-white p-0 shadow-2xl [&>button]:right-2 [&>button]:top-2 [&>button]:z-20 [&>button]:rounded-full [&>button]:bg-white/90 [&>button]:p-1.5 [&>button]:shadow-md"
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogTitle className="sr-only">Enquire about SSIM admissions</DialogTitle>
        <DialogDescription className="sr-only">Fill in the enquiry form and the SSIM admissions team will contact you.</DialogDescription>
        <div className="relative h-full overflow-hidden">
          <div className="h-full p-4 sm:p-6">
            <div
              className="npf_wgts h-full w-full [&_iframe]:!h-full [&_iframe]:!min-h-0 [&_iframe]:w-full"
              data-height="100%"
              data-w="0fcfc9608e978750ed1ee48671490e22"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
