import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { useLanguage } from '../context/LanguageContext'

export default function Landing() {
  const { t } = useLanguage()
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <header className="bg-white dark:bg-gray-800 p-6 flex justify-between items-center shadow">
        <h1 className="text-2xl font-bold text-blue-600">Risk Analyzer</h1>
        <div className="space-x-4 rtl:space-x-reverse">
          <Link to="/login"><Button variant="ghost">{t('nav.login')}</Button></Link>
          <Link to="/register"><Button>{t('nav.register')}</Button></Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <h2 className="text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">
          AI-Powered PDF Risk Analysis
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl">
          Instantly analyze your documents for potential risks using advanced language models and vector search.
        </p>
        
        <div className="w-full max-w-4xl h-64 mb-12">
          <Swiper spaceBetween={20} slidesPerView={2} className="h-full">
            <SwiperSlide>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow h-full flex items-center justify-center border-l-4 border-red-500">
                <span className="text-lg font-bold">High Risk: Missing Arbitration Clause</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow h-full flex items-center justify-center border-l-4 border-yellow-500">
                <span className="text-lg font-bold">Medium Risk: Unclear Payment Terms</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow h-full flex items-center justify-center border-l-4 border-green-500">
                <span className="text-lg font-bold">Low Risk: Standard NDA present</span>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <Link to="/register"><Button size="lg" className="text-xl px-8 py-4">Get Started</Button></Link>
      </main>
    </div>
  )
}
