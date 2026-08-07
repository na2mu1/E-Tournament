'use client'

import React from 'react'

const testimonials = [
  {name:'Luna', text:'AeroNova transformed our product visuals. Attention to detail is spectacular.'},
  {name:'Kai', text:'The platform feels premium and fast — excellent build quality.'},
  {name:'Ari', text:'Support is world-class. Design and performance are top notch.'}
]

export default function Testimonials(){
  return (
    <div className="space-y-6">
      <h3 className="text-center text-2xl font-semibold">What our customers say</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i)=> (
          <div key={i} className="glass p-6 rounded-2xl shadow-premium">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-pink-400 flex items-center justify-center text-black font-bold">{t.name[0]}</div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-yellow-300">★★★★★</div>
              </div>
            </div>
            <p className="mt-4 opacity-90">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
