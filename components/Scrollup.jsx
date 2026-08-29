'use client'

import { forwardRef } from 'react'

const Scrollup = forwardRef((props, ref) => {
  return (
    <div ref={ref} className="scrollUp" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <img src="/arrow-up.svg" />
    </div>
  )
})

export default Scrollup