'use client'

import React from 'react'

export default function Navbar(){
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 glass rounded-full px-4 py-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-pink-400 rounded-full flex items-center justify-center text-black font-bold">AN</div>
          <div className="font-semibold">AeroNova</div>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm opacity-90">
          <a className="hover:underline" href="#features">Features</a>
          <a className="hover:underline" href="#pricing">Pricing</a>
          <a className="hover:underline" href="#faq">FAQ</a>
          <a className="hover:underline" href="#contact">Contact</a>
          <button className="ml-2 px-4 py-2 rounded-full border border-white/6 glass text-sm">Login</button>
          <button className="ml-2 px-4 py-2 rounded-full btn-premium text-sm">Create Account</button>
        </div>
      </div>
    </nav>
  )
}
