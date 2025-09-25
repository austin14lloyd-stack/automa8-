
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function App(){
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)

  useEffect(()=>{
    const onResize = () => { if(window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return ()=> window.removeEventListener('resize', onResize)
  },[])

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if(!el) return
    const y = el.getBoundingClientRect().top + window.pageYOffset - 80
    window.scrollTo({top: y, behavior: 'smooth'})
  }

  return (
    <div className="min-h-screen text-white">
      <header className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 fixed w-full z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="AutoMa8" className="h-10 w-auto object-contain" />
          </div>
          <nav className="hidden md:flex gap-6 items-center text-slate-200">
            <button onClick={()=>scrollTo('services')} className="hover:text-white">Services</button>
            <button onClick={()=>scrollTo('benefits')} className="hover:text-white">Benefits</button>
            <button onClick={()=>scrollTo('pricing')} className="hover:text-white">Pricing</button>
            <button onClick={()=>scrollTo('contact')} className="px-3 py-2 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Get Free Trial</button>
          </nav>
          <div className="md:hidden">
            <button aria-label="menu" onClick={()=>setMenuOpen(!menuOpen)} className="p-2 rounded-md bg-slate-800/40">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
        {menuOpen && <div className="md:hidden bg-slate-900/95 border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
            <button onClick={()=>scrollTo('services')} className="text-left p-3 rounded hover:bg-slate-800/30">Services</button>
            <button onClick={()=>scrollTo('benefits')} className="text-left p-3 rounded hover:bg-slate-800/30">Benefits</button>
            <button onClick={()=>scrollTo('pricing')} className="text-left p-3 rounded hover:bg-slate-800/30">Pricing</button>
            <button onClick={()=>scrollTo('contact')} className="text-left p-3 rounded bg-gradient-to-r from-teal-400 to-pink-500 text-slate-900">Get Free Trial</button>
          </div>
        </div>}
      </header>

      <main className="pt-28">
        <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.6}} className="text-3xl md:text-5xl font-extrabold leading-tight">AutoMa8 — Infinite automation. Instant insights.</motion.h1>
            <motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.8}} className="mt-6 text-slate-300">We turn manual reporting and repetitive processes into automated, reliable systems. Dashboards that update themselves, reports that arrive on time, and processes that just work — freeing your team to focus on decisions.</motion.p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button onClick={()=>scrollTo('contact')} className="px-6 py-3 rounded-md bg-gradient-to-r from-teal-400 to-pink-500 text-slate-900 font-semibold shadow-lg">Start 1-Month Free Trial</button>
              <button onClick={()=>scrollTo('services')} className="px-6 py-3 rounded-md border border-slate-600 hover:border-slate-400">Explore Services</button>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
              <div className="p-4 bg-slate-800/40 rounded">
                <div className="text-2xl font-bold">40%</div>
                <div className="text-slate-300">Avg. reporting time reduction</div>
              </div>
              <div className="p-4 bg-slate-800/40 rounded">
                <div className="text-2xl font-bold">+20%</div>
                <div className="text-slate-300">Faster decision-making</div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 w-full">
            <div className="bg-gradient-to-br from-slate-800/40 to-slate-700/30 p-6 rounded-2xl shadow-2xl">
              <div className="relative h-56 md:h-72">
                <div className="absolute inset-6 flex flex-col justify-center">
                  <div className="text-3xl font-bold">AutoMa8</div>
                  <div className="mt-3 text-slate-300">Automation • Reporting • Dashboards</div>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-900/40 rounded">
                      <div className="text-sm text-slate-300">Custom Dashboards</div>
                      <div className="font-semibold mt-1">Real-time KPIs</div>
                    </div>
                    <div className="p-3 bg-slate-900/40 rounded">
                      <div className="text-sm text-slate-300">Automated Reports</div>
                      <div className="font-semibold mt-1">Scheduled & Accurate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="max-w-6xl mx-auto px-6 py-12">
          <motion.h2 initial={{y:10,opacity:0}} whileInView={{y:0,opacity:1}} transition={{duration:0.5}} className="text-3xl font-bold">Services we offer</motion.h2>
          <p className="mt-3 text-slate-300">From single report automation to enterprise data platforms — we design solutions to save time and improve decisions.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <ServiceCard title="Automated Reporting" desc="Schedule, automate and distribute reports from your databases and BI tools. Eliminate manual exports and errors." />
            <ServiceCard title="Dashboards & Visualisation" desc="Design and build interactive Power BI / Tableau dashboards that make insights intuitive and actionable." />
            <ServiceCard title="Process Automation" desc="Automate repetitive tasks across systems using SQL jobs, scripts and workflow automation." />
            <ServiceCard title="Data Integration & ETL" desc="Connect and consolidate data from multiple sources into a single reliable source of truth." />
            <ServiceCard title="Data Warehousing" desc="Design scalable data warehouses and data models to support reporting and analytical needs." />
            <ServiceCard title="Training & Governance" desc="Upskill teams, set reporting standards and implement data governance to keep insights trustworthy." />
          </div>
        </section>
        <section id="benefits" className="max-w-6xl mx-auto px-6 py-12 bg-slate-900/40 rounded-lg">
          <motion.h2 initial={{y:10,opacity:0}} whileInView={{y:0,opacity:1}} transition={{duration:0.5}} className="text-3xl font-bold">Why Business Intelligence matters</motion.h2>
          <p className="mt-3 text-slate-300">Modern organisations rely on accurate, timely data. BI turns raw data into decisions — and automation makes those decisions reliable and scalable.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <BenefitCard title="Faster Decisions" body="Real-time dashboards reduce lag between data and action." />
            <BenefitCard title="Higher Accuracy" body="Automated ETL and validation reduce human error in reports." />
            <BenefitCard title="Scalability" body="Processes that run unattended free technical teams to innovate." />
          </div>
        </section>
        <section id="pricing" className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-bold">Pricing</h3>
          <p className="mt-3 text-slate-300">We design tailored pilots based on your data and goals — contact us for pricing.</p>
          <div className="mt-6">
            <button onClick={()=>scrollTo('contact')} className="px-5 py-3 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Contact us for pricing</button>
          </div>
        </section>
        <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold">Submit a Request</h2>
          <p className="mt-2 text-slate-300">Tell us about your challenge — we'll propose a short pilot to prove the value.</p>
          <ContactForm />
        </section>
      </main>
      <footer className="border-t border-slate-800/60 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-6 text-slate-400 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="font-semibold">AutoMa8</div>
            <div className="text-sm">Automation • Reporting • Insights</div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={()=>setPreviewOpen(true)} className="px-3 py-2 bg-slate-800/50 rounded">📱 Mobile Preview</button>
            <div className="text-sm">Contact: hello@automa8.com • Durban, South Africa</div>
          </div>
        </div>
      </footer>
      {previewOpen && <MobilePreview onClose={()=>setPreviewOpen(false)} />}
    </div>
  )
}

function ServiceCard({ title, desc }){
  return (
    <motion.div whileHover={{ y: -6 }} className="p-6 bg-slate-800/30 rounded-lg">
      <div className="text-xl font-semibold">{title}</div>
      <div className="mt-2 text-slate-300">{desc}</div>
    </motion.div>
  )
}

function BenefitCard({ title, body }){
  return (
    <div className="p-6 bg-slate-800/30 rounded-lg">
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-2 text-slate-300">{body}</div>
    </div>
  )
}

function ContactForm(){
  const [status,setStatus]=React.useState('')
  const [message,setMessage]=React.useState('')
  async function handleSubmit(e){
    e.preventDefault()
    if(e.target.botField.value){ setStatus('error'); setMessage('❌ Bot submission detected.'); return }
    setStatus('loading'); setMessage('')
    const form = new FormData(e.target)
    try{
      const res = await fetch('https://formspree.io/f/mrbybkzl',{method:'POST',body:form,headers:{Accept:'application/json'}})
      const data = await res.json()
      if(res.ok){ setStatus('success'); setMessage('✅ Request sent! Check your inbox — we’ll reply within 48 hours.'); e.target.reset(); window.scrollTo({top:0,behavior:'smooth'}) }
      else { setStatus('error'); if(data.errors && data.errors.length>0) setMessage('❌ '+data.errors.map(err=>err.message).join(', ')); else setMessage('❌ Something went wrong. Please try again.') }
    }catch(err){ setStatus('error'); setMessage('❌ Network error: '+err.message) }
  }
  return (
    <form onSubmit={handleSubmit} className="mt-6 grid md:grid-cols-2 gap-6">
      <input type="text" name="botField" className="hidden" tabIndex="-1" autoComplete="off" />
      <input name="name" required placeholder="Your full name" className="p-3 rounded bg-slate-800/50" />
      <input name="email" type="email" required placeholder="Email address" className="p-3 rounded bg-slate-800/50" />
      <input name="company" placeholder="Company (optional)" className="p-3 rounded bg-slate-800/50" />
      <select name="service" className="p-3 rounded bg-slate-800/50">
        <option>Automated Reporting</option>
        <option>Dashboards</option>
        <option>Process Automation</option>
        <option>Data Integration</option>
      </select>
      <textarea name="details" placeholder="Briefly describe your challenge" className="p-3 rounded bg-slate-800/50 md:col-span-2" rows={6}></textarea>
      <div className="md:col-span-2 flex flex-col gap-2">
        <button type="submit" className="px-6 py-3 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Submit Request & Claim Free Trial</button>
        {status==='loading' && <div className="text-slate-400 text-sm">⏳ Sending...</div>}
        {status==='success' && <div className="text-green-400 text-sm">{message}</div>}
        {status==='error' && <div className="text-red-400 text-sm">{message}</div>}
      </div>
    </form>
  )
}

function MobilePreview({onClose}){
  const src = window.location.origin
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6">
      <div className="relative bg-slate-900 rounded-3xl shadow-2xl w-[360px] max-w-[90vw]">
        <div className="flex items-center justify-center h-8">
          <div className="w-36 h-2 rounded-full bg-slate-800/60"></div>
        </div>
        <div style={{height: '640px'}} className="bg-white rounded-b-3xl overflow-hidden">
          <iframe title="mobile-preview" src={src} style={{width:'100%',height:'100%',border:0}}></iframe>
        </div>
        <button onClick={onClose} className="absolute top-3 right-3 p-1 bg-white/90 rounded">✕</button>
      </div>
    </div>
  )
}
