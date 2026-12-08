import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, BriefcaseBusiness, CalendarDays, CheckCircle2, ChevronDown, FileCheck2, GraduationCap, MapPin, Menu, Search, ShieldCheck, Sparkles } from 'lucide-react'

const counties = ['All counties', 'Mombasa', 'Kilifi', 'Kwale', 'Tana River', 'Lamu', 'Taita Taveta']
const categories = [
  { id: 'all', label: 'All opportunities', icon: Sparkles },
  { id: 'bursary', label: 'Bursaries', icon: FileCheck2 },
  { id: 'tvet_course', label: 'TVET training', icon: GraduationCap },
  { id: 'apprenticeship', label: 'Apprenticeships', icon: BriefcaseBusiness },
]
const documents = [
  'National ID or birth certificate',
  'KCSE or KCPE result slip',
  'Chief or Assistant Chief letter',
  'Admission letter',
  'Fee structure',
  'Parent or guardian ID copy',
]

function App() {
  const [county, setCounty] = useState('All counties')
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('opportunities')
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pwani-fursa-checklist') || '{}') } catch { return {} }
  })
  const completed = documents.filter((item) => checked[item]).length
  const progress = Math.round((completed / documents.length) * 100)

  function toggleDocument(item) {
    const next = { ...checked, [item]: !checked[item] }
    setChecked(next)
    localStorage.setItem('pwani-fursa-checklist', JSON.stringify(next))
  }

  const categoryLabel = useMemo(() => categories.find((item) => item.id === category)?.label, [category])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-3" aria-label="Pwani Fursa home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-ocean-700 text-white"><Sparkles size={21} /></span>
            <span><span className="block text-lg font-extrabold tracking-tight text-ocean-800">Pwani Fursa</span><span className="block text-[11px] font-medium text-slate-500">Opportunities at your fingertips</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <button onClick={() => setActiveTab('opportunities')} className="hover:text-ocean-700">Opportunities</button>
            <button onClick={() => setActiveTab('institutions')} className="hover:text-ocean-700">TVET institutions</button>
            <button onClick={() => setActiveTab('checklist')} className="hover:text-ocean-700">My checklist</button>
          </nav>
          <button onClick={() => setActiveTab('alerts')} className="rounded-full bg-coral-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-coral-600">Get alerts</button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-ocean-800 via-ocean-700 to-sky-600 text-white">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[40px] border-white/5" />
          <div className="absolute -bottom-36 right-1/4 h-72 w-72 rounded-full bg-white/5" />
          <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide"><MapPin size={13} /> COASTAL KENYA</span>
              <h1 className="mt-5 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">Your next opportunity <span className="text-orange-200">starts here.</span></h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-sky-100 sm:text-lg">Find bursaries, practical skills training and apprenticeship opportunities to help you take your next step.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => { setActiveTab('opportunities'); document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' }) }} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-ocean-800 shadow-lg hover:bg-sky-50">Explore opportunities <ArrowRight size={17} /></button>
                <button onClick={() => setActiveTab('checklist')} className="rounded-xl border border-white/40 px-5 py-3 font-bold text-white hover:bg-white/10">Prepare your documents</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: '6', label: 'Coastal counties', icon: MapPin },
                { value: '3', label: 'Opportunity pathways', icon: BookOpen },
                { value: '1', label: 'Place to start', icon: Sparkles },
                { value: 'Free', label: 'To explore listings', icon: CheckCircle2 },
              ].map(({ value, label, icon: Icon }) => <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"><Icon className="mb-4 text-orange-200" size={21} /><div className="text-2xl font-black">{value}</div><div className="mt-1 text-xs text-sky-100">{label}</div></div>)}
            </div>
          </div>
        </section>

        <section id="discover" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-coral-600">Make your move</p><h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">Discover opportunities</h2><p className="mt-2 text-sm text-slate-500">Search by opportunity type or the county where you live.</p></div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700"><ShieldCheck size={16} /> Verified information is our priority</div>
          </div>

          <div className="mt-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[1fr_210px] sm:p-4">
            <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4"><Search className="shrink-0 text-slate-400" size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search opportunities, courses or organisations" className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400" /></label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3"><MapPin size={17} className="text-ocean-700" /><select value={county} onChange={(e) => setCounty(e.target.value)} className="w-full bg-transparent py-3 text-sm font-semibold outline-none">{counties.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={15} className="text-slate-400" /></label>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
            {categories.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setCategory(id)} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${category === id ? 'bg-ocean-800 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-ocean-600'}`}><Icon size={16} />{label}</button>)}
          </div>

          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-ocean-700"><Search size={25} /></span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">We are preparing verified listings</h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">There are no published listings to show yet. We are building the directory carefully so that each opportunity has a reliable source and clear application information.</p>
            <p className="mt-3 text-xs text-slate-400">Showing: {categoryLabel} · {county}{query ? ` · Search: “${query}”` : ''}</p>
            <button onClick={() => setActiveTab('alerts')} className="mt-5 rounded-xl bg-ocean-700 px-5 py-3 text-sm font-bold text-white hover:bg-ocean-800">Get notified when listings arrive</button>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-coral-600">Get ready to apply</p><h2 className="mt-2 text-2xl font-extrabold text-slate-900">Your bursary document checklist</h2><p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">Keep track of common documents as you prepare. Your checklist progress is saved on this device; it does not require an account.</p><button onClick={() => setActiveTab('checklist')} className="mt-5 inline-flex items-center gap-2 font-bold text-ocean-700">Open checklist <ArrowRight size={16} /></button></div>
            <div className="rounded-2xl bg-slate-50 p-5 sm:p-6"><div className="flex items-center justify-between"><span className="font-bold text-slate-800">Preparation progress</span><span className="text-sm font-extrabold text-ocean-700">{progress}%</span></div><div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-coral-500 transition-all" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-xs text-slate-500">{completed} of {documents.length} documents checked</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{documents.slice(0, 4).map((item) => <div key={item} className="flex items-center gap-2 text-xs text-slate-600"><CheckCircle2 size={15} className={checked[item] ? 'text-emerald-600' : 'text-slate-300'} />{item}</div>)}</div></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {[{ icon: FileCheck2, title: 'Bursaries', text: 'Find financial support and prepare your application documents.' }, { icon: GraduationCap, title: 'TVET training', text: 'Explore practical courses and institutions for your career path.' }, { icon: BriefcaseBusiness, title: 'Apprenticeships', text: 'Discover opportunities to learn through hands-on experience.' }].map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-sky-50 text-ocean-700"><Icon size={21} /></span><h3 className="mt-4 font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></article>)}
          </div>
        </section>

        {activeTab === 'checklist' && <div className="fixed inset-0 z-40 overflow-y-auto bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="checklist-title"><div className="mx-auto mt-10 max-w-xl rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-coral-600">Your preparation tracker</p><h2 id="checklist-title" className="mt-1 text-xl font-extrabold">Bursary document checklist</h2></div><button onClick={() => setActiveTab('opportunities')} className="rounded-lg px-3 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100">Close</button></div><p className="mt-2 text-sm text-slate-500">Requirements differ between bursary providers. Always check the official application instructions.</p><div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-xs text-slate-500">{completed}/{documents.length} completed</p><div className="mt-5 space-y-3">{documents.map((item) => <label key={item} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm"><input type="checkbox" checked={Boolean(checked[item])} onChange={() => toggleDocument(item)} className="h-4 w-4 accent-ocean-700" /><span className={checked[item] ? 'text-slate-400 line-through' : 'font-medium text-slate-700'}>{item}</span></label>)}</div><button onClick={() => { setChecked({}); localStorage.removeItem('pwani-fursa-checklist') }} className="mt-5 text-xs font-semibold text-slate-500 underline">Reset checklist</button></div></div>}

        {activeTab === 'alerts' && <div className="fixed inset-0 z-40 overflow-y-auto bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="alerts-title"><div className="mx-auto mt-10 max-w-lg rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-coral-600">Stay informed</p><h2 id="alerts-title" className="mt-1 text-xl font-extrabold">Opportunity alerts</h2></div><button onClick={() => setActiveTab('opportunities')} className="rounded-lg px-3 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100">Close</button></div><p className="mt-3 text-sm leading-6 text-slate-500">Alert subscriptions will be enabled after the notification service is connected. We will ask for your consent before sending WhatsApp or email updates.</p><div className="mt-5 rounded-xl bg-sky-50 p-4 text-sm text-ocean-800">Coming soon: choose your county and the types of opportunities you want to hear about.</div></div></div>}

        {activeTab === 'institutions' && <div className="fixed inset-0 z-40 overflow-y-auto bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="institutions-title"><div className="mx-auto mt-10 max-w-lg rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><h2 id="institutions-title" className="text-xl font-extrabold">TVET institution directory</h2><button onClick={() => setActiveTab('opportunities')} className="rounded-lg px-3 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100">Close</button></div><p className="mt-3 text-sm leading-6 text-slate-500">The institution directory is being prepared. Published profiles will include location, courses, contacts and accreditation information that can be checked against official records.</p></div></div>}
      </main>
      <footer className="bg-slate-950 text-slate-300"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-xs sm:px-6 md:flex-row md:items-center md:justify-between"><span className="font-bold text-white">Pwani Fursa</span><span>Connecting Coastal Kenya to opportunity.</span><span>Always confirm details with the official opportunity provider.</span></div></footer>
    </div>
  )
}

export default App
