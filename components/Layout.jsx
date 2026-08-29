'use client'
import { useEffect, useRef } from 'react'

import Navbar from './Navbar';
import WhatsappSub from './WhatsappSub';
import Footer from './Footer';
import CallUs from './CallUs';
import Scrollup from './Scrollup';
// import BottomNav from './BottomNav';

export default function Layout({ children, t, mainClassName = '' }) {
  
  const callUsRef = useRef(null)
  const scrollUpRef = useRef(null)

  useEffect(() => {
    // التحقق من وجود العناصر
    if (!scrollUpRef.current || !callUsRef.current) return

    const handleScroll = () => {

      const scrollY = window.scrollY
      const threshold = 1050

      if (scrollY > threshold) {
        scrollUpRef.current.style.transform = 'translateY(0)'
        callUsRef.current.style.transform = 'translateY(0)'
      } else {
        scrollUpRef.current.style.transform = 'translateY(330%)'
        callUsRef.current.style.transform = 'translateY(52%)'
      }
    }

    // إضافة مستمع الحدث
    window.addEventListener('scroll', handleScroll)

    // تنفيذ الدالة فوراً لتحديد الحالة الأولية
    handleScroll()

    // تنظيف المستمع عند إزالة المكون
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar t={t.nav} />
      <main className={`flex-grow bg-background ${mainClassName}`}>
        {children}
      </main>
      <WhatsappSub t={t.whatsapp} />
      <Footer t={t.footer} />
      <CallUs ref={callUsRef} />
      <Scrollup ref={scrollUpRef} />
      {/* <BottomNav t={t.nav}/> */}
    </div>
  );
}