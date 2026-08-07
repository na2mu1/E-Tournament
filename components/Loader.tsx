'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function Loader(){
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60">
      <motion.div animate={{scale:[1,1.12,1]}} transition={{duration:1.6, repeat: Infinity}} className="w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400 to-pink-400 flex items-center justify-center shadow-2xl">
        <div className="w-24 h-24 rounded-full bg-black/40 border border-white/6 backdrop-blur flex items-center justify-center">AeroNova</div>
      </motion.div>
    </div>
  )
}
