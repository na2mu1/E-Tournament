'use client'

import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-pink-400 rounded-full flex items-center justify-center text-black font-bold">AN</div>
            <div>
              <div className="font-semibold">AeroNova</div>
              <div className="text-sm opacity-80">© {new Date().getFullYear()} AeroNova. All rights reserved.</div>
            </div>
          </div>
          <div className="flex items-center gap-4 opacity-90">
            <input className="glass px-4 py-2 rounded-full" placeholder="Subscribe" />
            <button className="btn-premium px-4 py-2 rounded-full">Subscribe</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
