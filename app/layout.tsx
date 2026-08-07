import './styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'AeroNova — Premium Digital Platform',
  description: 'AeroNova — cinematic, futuristic SaaS landing page. Fast, secure, modern, reliable.'
}

export default function RootLayout({ children }:{children:React.ReactNode}){
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
