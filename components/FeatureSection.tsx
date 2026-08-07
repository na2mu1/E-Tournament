'use client'

import React from 'react'

export default function FeatureSection(){
  const features = [
    'Cinematic real-time background',
    'End-to-end encryption',
    'Lightning-fast APIs',
    'Global distribution',
    'Premium analytics',
    '24/7 priority support'
  ]
  return (
    <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((f, i)=> (
        <div key={i} className="glass p-6 rounded-2xl shadow-premium hover:-translate-y-2 transition-transform">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-pink-400 flex items-center justify-center text-black font-bold">{i+1}</div>
          <h3 className="mt-4 font-semibold text-lg">{f}</h3>
          <p className="mt-2 opacity-80 text-sm">Delightful, secure, and high-performance experience tailored for premium customers.</p>
        </div>
      ))}
    </div>
  )
}
