'use client'
import { useEffect, useState, forwardRef } from 'react'

const CallUs = forwardRef((props, ref) => {

  const [isShareOpen, setIsShareOpen] = useState(false)
  const [isCallsVisible, setIsCallsVisible] = useState(true)

  const [pageURL, setPageURL] = useState('')
  const [isMounted, setIsMounted] = useState(false)

  const toggleShare = () => {
    setIsShareOpen(!isShareOpen)
    
    // إذا كانت قائمة المكالمات ظاهرة، قم بإخفائها
    if (isCallsVisible) {
      setIsCallsVisible(false)
    }
  }

  useEffect(() => {
    setIsMounted(true)
    setPageURL(window.location.href)
  }, [])

  // الدوال تُعرّف فقط بعد التحميل
  const shareOnFacebook = () => {
    if (!isMounted) return
    window.open('https://www.facebook.com/sharer/sharer.php?u=' + pageURL, '_blank')
  }
  
  const shareOnTwitter = () => {
    if (!isMounted) return
    window.open('https://x.com/intent/post?url=' + pageURL, '_blank')
  }
  
  const shareOnWhatsApp = () => {
    if (!isMounted) return
    window.open('https://api.whatsapp.com/send?text=' + pageURL, '_blank')
  }
  
  const copyLink = async () => {
    if (!isMounted) return
    
    try {
      await navigator.clipboard.writeText(window.location.href)
    } catch (err) {
      console.error('فشل النسخ:', err)
    }
  }

  return (
    <div ref={ref} className="call-us">

      <a href="tel:+201023532156" target="_blank" className="call block mb-3"></a>

      <a href="https://wa.me/201023532156" target="_blank" className="whats block mb-3"> </a>

      <div className={`relative share-icon ${isShareOpen ? 'close-icon' : ''}`} onClick={ ()=> toggleShare()}>
        <ul className={`social-media ${isShareOpen ? '' : 'hidden'}`}>
          <li className="social-item flex justify-center mb-2">
            <div className="flex items-center" onClick={()=> shareOnFacebook()}>
              <a target="_blank" style={{color: "#0d6efd;"}}>Facebook</a>
              <img src="/facebook-logo.svg" className="ms-2" width="22px" alt="facebook-logo" />
            </div>
          </li>
          <li className="social-item flex justify-center mb-2">
            <div className="flex items-center" onClick={()=> shareOnTwitter()}>
              <a target="_blank" className="text-black">X (Twitter)</a>
              <img src="/twitter_x.svg" className="ms-2" width="22px" alt="x-logo" />
            </div>
          </li>
          <li className="social-item flex justify-center mb-2">
            <div className="flex items-center" onClick={() => shareOnWhatsApp()}>
              <a target="_blank" className="text-green-500">WhatsApp</a>
              <img src="/whats-logo.svg" className="ms-2" width="22px" alt="whats-logo" />
            </div>
          </li>
          <li className="social-item flex justify-center mb-2">
            <div className="copy-link flex items-center" onClick={() => copyLink()}>
              <span className="text-primary">Copy Link</span>
              <img src="/copy.svg" className="ms-2" width="18px" alt="whats-logo" />
            </div>
          </li>
        </ul>
      </div>

    </div>
  )
})

export default CallUs