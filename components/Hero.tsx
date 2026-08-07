'use client'

import React from 'react'
import { motion } from 'framer-motion'
import ThreeScene from './ThreeScene'

export default function Hero(){
  return (
    <section className="relative h-screen overflow-hidden">
      <ThreeScene />
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="w-1/2">
            <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="text-6xl font-extrabold leading-tight">
              AeroNova
              <br />
              Premium Digital Platform
            </motion.h1>
            <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4}} className="mt-6 text-xl text-sky-200">
              Fast · Secure · Modern · Reliable
            </motion.p>
            <motion.div className="mt-8 flex gap-4" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}>
              <button className="btn-premium px-6 py-3 rounded-full shadow-lg glow-on-hover">Get Started</button>
              <button className="glass px-6 py-3 rounded-full border border-white/6">Explore Packages</button>
            </motion.div>
          </div>
          <div className="w-1/2 flex justify-end">
            <div className="w-[520px] h-[420px] glass rounded-2xl p-4 shadow-premium">
              <div className="h-full relative">
                <div className="absolute left-4 top-4 text-sm opacity-70">DEMO MODE</div>
                <div className="absolute inset-8 bg-gradient-to-br from-cyan-400/10 to-pink-400/6 rounded-lg"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5/6 h-40 glass rounded-lg flex items-center justify-center">Animated widgets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
