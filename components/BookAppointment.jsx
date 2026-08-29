'use client'

import { useState, useRef } from 'react';
import Image from 'next/image';
import Container from './Container';

const BookAppointment = ({formClass, imgClass}) => {
  // حالة الحقول
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    service: 'كشف',
    message: ''
  })

  // حالة عرض رسالة التأكيد
  const [isSubmitted, setIsSubmitted] = useState(false)

  // مراجع للإلغاء (اختياري)
  const formRef = useRef(null)

  // معالجة تغيير الحقول النصية
  const handleInputChange = (e) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  // معالجة تغيير الخدمة (radio)
  const handleServiceChange = (e) => {
    setFormData(prev => ({
      ...prev,
      service: e.target.value
    }))
  }

  // معالجة الإرسال عبر واتساب
  const handleSend = () => {
    const { name, phone, whatsapp, service, message } = formData

    const bookingTitle = 'طلب حجز موعد'
    const whatsURL = `https://wa.me/+201023532156?text=${encodeURIComponent(
      `${bookingTitle}%0a` +
      `الاسم : ${name}%0a` +
      `رقم الموبايل : ${phone}%0a` +
      `رقم الواتس : ${whatsapp}%0a` +
      `الخدمة : ${service}%0a` +
      `رسالة / استفسار : ${message}`
    )}`

    window.open(whatsURL, '_blank')
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  // معالجة الإلغاء (مسح الحقول)
  const handleCancel = () => {
    setFormData({
      name: '',
      phone: '',
      whatsapp: '',
      service: 'كشف',
      message: ''
    })
  }

  // قوائم الخدمات والفروع
  const services = [
    { id: 'revealed', label: 'كشف' },
    { id: 'consultation', label: 'استشارة' },
    { id: 'correction-process', label: 'عملية تصحيح' },
    { id: 'corneal-process', label: 'عملية تثبيت قرنية' },
    { id: 'corneal-transplantation', label: 'عملية زرع قرنية' },
    { id: 'lens-process', label: 'عملية زرع عدسة' },
    { id: 'cataract-process', label: 'عملية مياه بيضاء' },
    { id: 'glaucoma-process', label: 'عملية مياه زرقاء' },
    { id: 'injection-process', label: 'عملية حقن' },
  ]

  return (
    <section id='CTA' className="py-16 lg:py-24 bg-secondary/10 dark:bg-card">

      <Container>

        <h2 className="headline mt-10">
          طلب حجز موعد
        </h2>


          <div className={formClass}>

          <div className="bg-background max-w-xl mx-auto mt-10 p-5 md:p-10 rounded-3xl border border-primary/30 shadow-lg">
            <div className="w-full max-w-lg mx-auto">
              <form ref={formRef} className="space-y-4 text-foreground">

                <div>
                  <label htmlFor="name" className="block text-gray-600 dark:text-gray-300 mb-1 text-sm font-medium">
                    الاسم بالكامل
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full text-foreground px-4 py-3 mt-2 rounded-xl border border-primary/30 bg-card focus:none focus:outline-none"
                    placeholder=""
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-600 dark:text-gray-300 mb-1 text-sm font-medium">
                    رقم الموبايل
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full text-foreground px-4 py-3 mt-2 rounded-xl border border-primary/30 bg-card focus:none focus:outline-none"
                    placeholder=""
                  />
                </div>

                <div>
                  <label htmlFor="whatsapp" className="block text-gray-600 dark:text-gray-300 mb-1 text-sm font-medium">
                    رقم الواتس
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    className="w-full text-foreground px-4 py-3 mt-2 rounded-xl border border-primary/30 bg-card focus:none focus:outline-none"
                    placeholder=""
                  />
                </div>

                {/* الخدمة */}
                <div>
                  <span className="block text-gray-600 dark:text-gray-300 mb-2 text-sm font-medium">الخدمة</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pr-3">
                    {services.map((service) => (
                      <div key={service.id} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="service"
                          id={service.id}
                          value={service.label}
                          checked={formData.service === service.label}
                          onChange={handleServiceChange}
                          className="w-4 h-4 text-primary focus:ring-primary/50 border-primary/30"
                        />
                        <label htmlFor={service.id} className="text-sm text-foreground cursor-pointer">
                          {service.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* رسالة */}
                <div>
                  <label htmlFor="message" className="block text-gray-600 dark:text-gray-300 mb-1 text-sm font-medium">
                    رسالة / استفسار
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 mt-2 rounded-xl border border-primary/30 bg-card focus:none focus:outline-none resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                {/* أزرار الإرسال والإلغاء */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <button
                    type="button"
                    onClick={handleSend}
                    className="flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 text-white font-semibold py-3 px-8 rounded-xl transition duration-200 min-w-[140px]"
                  >
                    <span>إرسال</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="bg-foreground/10 hover:bg-foreground/15 text-foreground font-semibold py-3 px-8 rounded-xl transition duration-200 min-w-[140px]"
                  >
                    إلغاء
                  </button>
                </div>
              </form>

              <p className="text-sm text-foreground mt-5">
                * بعد إرسال طلب الحجز، سيتم إرسال موعد ورقم الحجز الخاص بك عن طريق الواتساب.
              </p>

              {/* رسالة تأكيد الإرسال */}
              {isSubmitted && (
                <div className="mt-4 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 p-4 rounded-xl border border-green-300 dark:border-green-700 text-center transition">
                  ✅ تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً.
                </div>
              )}
            </div>
          </div>

          <div className={imgClass}>
            <Image
              src='/BookAppointment.svg'
              alt='BookAppointment photo'
              width={500}
              height={300}
              quality={100}
              className=''
            />
          </div>

        </div>

      </Container>

    </section>
  )
}

export default BookAppointment