'use client'

import React from 'react'

export default function Pricing(){
  const plans = [
    {name:'Starter', price:'$9', perks:['Basic analytics','Email support']},
    {name:'Pro', price:'$29', perks:['Advanced analytics','Priority support','Team seats']},
    {name:'Premium', price:'$99', perks:['SLA 99.99%','Dedicated manager','Custom integrations']},
    {name:'Enterprise', price:'Contact', perks:['Onboarding','SLA & Security','Custom contract']}
  ]
  return (
    <div id="pricing" className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {plans.map((p, i)=> (
        <div key={i} className={`glass p-6 rounded-2xl shadow-premium transform hover:-translate-y-3 transition-transform ${i===2? 'border-2 border-cyan-400':''}`}>
          {i===2 && <div className="absolute -mt-12 ml-2 bg-accent text-black px-3 py-1 rounded-full text-xs">Most Popular</div>}
          <h4 className="font-semibold text-xl">{p.name}</h4>
          <div className="mt-4 text-3xl font-bold">{p.price}</div>
          <ul className="mt-4 space-y-2 text-sm opacity-90">
            {p.perks.map((x,idx)=> <li key={idx}>• {x}</li>)}
          </ul>
          <button className="mt-6 btn-premium px-4 py-2 rounded-full">Choose</button>
        </div>
      ))}
    </div>
  )
}
