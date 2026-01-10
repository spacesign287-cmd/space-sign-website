"use client"

import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface EnglishWrapperProps {
  children: React.ReactNode
}

export default function EnglishWrapper({ children }: EnglishWrapperProps) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
