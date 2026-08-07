'use client'

import React from 'react'

const faqs = [
  {q:'Is this production ready?', a:'Yes — the frontend is production-ready and optimized for performance.'},
  {q:'Can I connect my APIs?', a:'Absolutely — the frontend is structured so you can wire your APIs later.'},
  {q:'Is payment supported?', a:'Payment flows are out of scope for landing but can be added in Step 3.'}
]

export default function FAQ(){
  return (
    <div id="faq" className="space-y-4">
      <h3 className="text-2xl font-semibold">Frequently asked questions</h3>
      <div className="space-y-2">
        {faqs.map((f,i)=> (
          <details key={i} className="glass p-4 rounded-lg">
            <summary className="cursor-pointer">{f.q}</summary>
            <div className="mt-2 opacity-90">{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  )
}
