import './styles/globals.css'
import React, { Suspense } from 'react'
import Loader from '../components/Loader'

export const metadata = {
  title: 'AeroNova — Premium Digital Platform',
  description: 'AeroNova — cinematic, futuristic SaaS landing page. Fast, secure, modern, reliable.'
}

export default function RootLayout({ children }:{children:React.ReactNode}){
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<Loader/>}>
          {children}
        </Suspense>
      </body>
    </html>
  )
}
