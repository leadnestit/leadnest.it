import { createRoot } from 'react-dom/client'
import { useRef, useState } from 'react'
import './style.css'

const artwork = [
  {
    "image": "/work/business-seen.webp",
    "title": "Get Your Business Seen",
    "width": 1672,
    "height": 941
  },
  {
    "image": "/work/shop-local.webp",
    "title": "Support Your Local Businesses",
    "width": 1672,
    "height": 941
  },
  {
    "image": "/work/country-atv.webp",
    "title": "Country ATV & Cycle",
    "width": 1672,
    "height": 941
  },
  {
    "image": "/work/signs-delivered.webp",
    "title": "Signs Delivered business cards",
    "width": 1536,
    "height": 1024
  }
]

const email = 'leadnestit@gmail.com'
const whatsapp = 'https://wa.me/8801609171025'
const services = [
  { name: 'Web Development', icon: 'code', text: 'Responsive business websites and landing pages that make it easy for customers to find you and take the next step.' },
  { name: 'AI & Automation', icon: 'chip', text: 'Connect the tools you already use and automate repetitive tasks, from intake forms to lead follow-ups.' },
  { name: 'Creative Design', icon: 'design', text: 'Brand identities, campaign visuals and print-ready designs that give your business a consistent look.' },
  { name: 'Digital Marketing', icon: 'chart', text: 'Plan campaigns, shape offers and create content that speaks to the people you want to reach.' },
  { name: 'Video Production', icon: 'video', text: 'Turn your ideas or footage into promotional videos, social content and clear product explainers.' },
  { name: 'Business Solutions', icon: 'layers', text: 'Bring scattered information into practical dashboards and workflows your team can use every day.' },
]

const icons: Record<string, string> = {
  code: 'M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
  chip: 'M7 7h10v10H7zM9 1v6m6-6v6M9 17v6m6-6v6M1 9h6m-6 6h6m10-6h6m-6 6h6',
  design: 'M4 20l4-9 9-7 3 3-7 9-9 4Zm4-9 5 5m2-9 3 3',
  chart: 'M3 4v16h18M7 15l5-5 4 2 5-7',
  video: 'M3 5h18v14H3zM10 9l5 3-5 3z',
  layers: 'M12 3l9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
}

function Brand() {
  return <a className="brand" href="#home" aria-label="LeadNest IT home">
    <img src="/leadnest-emblem.webp" alt="" width="42" height="42" />
    <span>LeadNest <b>IT</b></span>
  </a>
}

function App() {
  const viewer = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(0)
  const current = artwork[selected]
  const move = (offset: number) => setSelected(index => (index + offset + artwork.length) % artwork.length)
  const [inquiryService, setInquiryService] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [['Home', '#home'], ['Services', '#services'], ['Our Work', '#work'], ['Our Process', '#process'], ['Contact', '#contact']]
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <div className="shell header-inner">
        <Brand />
        <button type="button" className="menu" aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="button button-small header-cta" href="#inquiry">Start a project</a>
      </div>
    </header>
    <main id="main">
      <section className="hero" id="home">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">DIGITAL STUDIO · DHAKA, BANGLADESH</p>
            <h1>Build smarter.<br />Automate faster.<br /><em>Grow beyond borders.</em></h1>
            <p className="intro">LeadNest IT builds websites, designs brands and automates everyday work for growing businesses.</p>
            <div className="actions">
              <a className="button" href="#inquiry">Start a project</a>
              <a className="button secondary" href={whatsapp}>Chat on WhatsApp</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-outer"></div><div className="orbit orbit-middle"></div>
            <div className="emblem"><img src="/leadnest-emblem.webp" alt="" width="434" height="420" fetchPriority="high" /></div>
            <span className="art-caption">BUILD. AUTOMATE. GROW.</span>
          </div>
        </div>
      </section>

      <section className="section shell" id="services">
        <div className="section-intro">
          <p className="eyebrow">SERVICES</p>
          <h2>Digital solutions for<br />growing businesses.</h2>
          <p>Choose a service or tell us what you’re working on.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({name, icon, text}) => <article className={"service service-" + icon} key={name}>
            <div className="service-art" aria-hidden="true"><i /><i /><i />
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icons[icon]} /></svg></div>
            <h3>{name}</h3>
            <p>{text}</p>
            <a href="#inquiry" onClick={() => setInquiryService(name)} aria-label={'Start a project in ' + name}>Start a project</a>
          </article>)}
        </div>
      </section>

      <section className="shell about-section" id="about" aria-labelledby="about-title">
        <div className="about-panel">
          <div>
            <p className="eyebrow">NIKETAN, DHAKA</p>
            <h2 id="about-title">About LeadNest IT</h2>
            <p>We’re a digital studio in Niketan, Gulshan. Our first conversation starts with your customers: who do you want to reach, and what should they be able to do?</p>
            <a className="button secondary" href="#work">View Our Work</a>
          </div>
          <div className="about-example">
            <h3>Planning a launch</h3>
            <p>Say you’re opening a shop. We can design its visual identity, build a website where customers can see your products, and use the same colours and imagery in your opening-week campaign.</p>
          </div>
        </div>
      </section>

      <section className="shell work-section" id="work" aria-labelledby="work-title">
        <h2 id="work-title">Our work</h2>
        <article className="work-project">
          <div>
            <p className="eyebrow">DELIVERED CLIENT PROJECT</p>
            <h3>Best Video Network</h3>
            <p>Video advertising services</p>
          </div>
          <a className="button secondary" href="https://bestvideonetwork.com/" aria-label="Visit the Best Video Network website">Visit client website</a>
          <div className="work-gallery">
            {artwork.map(({image, title, width, height}, index) => (
              <button type="button" key={image} onClick={() => { setSelected(index); viewer.current?.showModal() }} aria-label={'View full artwork: ' + title}>
                <img src={image} alt={title} width={width} height={height} loading="lazy" />
                <span>{title}</span>
              </button>
            ))}
          </div>
          <dialog ref={viewer} className="viewer" aria-labelledby="art-title" onKeyDown={event => {
            if (event.key === 'ArrowLeft') move(-1)
            if (event.key === 'ArrowRight') move(1)
          }}>
            <div className="viewer-top"><span>{selected + 1} / {artwork.length}</span><button onClick={() => viewer.current?.close()}>Close</button></div>
            <img src={current.image} alt={current.title} />
            <h3 id="art-title" aria-live="polite">{current.title}</h3>
            <div className="viewer-controls"><button onClick={() => move(-1)}>Previous</button><button onClick={() => move(1)}>Next</button></div>
          </dialog>
        </article>
      </section>

      <section id="process" className="section process">
        <div className="shell">
          <p className="eyebrow">OUR PROCESS</p>
          <h2>From first conversation to launch.</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            <li><h3>Discover</h3><p>We talk through your goals, audience and timeline.</p></li>
            <li><h3>Build and review</h3><p>We share work in progress so you can give feedback before launch.</p></li>
            <li><h3>Launch and hand over</h3><p>We check the final work together and hand over the files or access you need.</p></li>
          </ol>
        </div>
      </section>

      <section className="shell section" id="inquiry" aria-labelledby="inquiry-title">
        <h2 id="inquiry-title">Start a project</h2>
        <p className="form-help">Tell us what you need. Review your draft in WhatsApp or your email app before sending.</p>
        <form className="inquiry-form" onSubmit={event => {
          event.preventDefault()
          const form = event.currentTarget
          const fields = new FormData(form)
          const brief = String(fields.get('brief')).trim()
          if (!brief) {
            const input = form.elements.namedItem('brief') as HTMLTextAreaElement
            input.setCustomValidity('Please describe your project.')
            input.reportValidity()
            return
          }
          const budget = String(fields.get('budget')).trim()
          const deadline = fields.get('deadline')
          const message = [
            'Hi LeadNest IT, I’d like to discuss a project.',
            'Service: ' + fields.get('service'),
            'Project: ' + brief,
            budget && 'Budget: ' + budget,
            deadline && 'Deadline: ' + deadline,
          ].filter(Boolean).join('\n')
          const submitter = (event.nativeEvent as SubmitEvent).submitter
          const body = encodeURIComponent(message)
          const subject = encodeURIComponent('Project inquiry — ' + fields.get('service'))
          const destination = submitter instanceof HTMLButtonElement && submitter.value === 'email'
            ? 'mailto:' + email + '?subject=' + subject + '&body=' + body
            : whatsapp + '?text=' + body
          window.location.assign(destination)
        }}>
          <label>Service<select name="service" required value={inquiryService} onChange={event => setInquiryService(event.target.value)}><option value="" disabled>Select a service</option>{services.map(service => <option key={service.name}>{service.name}</option>)}<option>Help me choose</option></select></label>
          <label>Project description<textarea name="brief" rows={3} required maxLength={1500} onInput={e => e.currentTarget.setCustomValidity('')} /></label>
          <div className="inquiry-row">
            <label>Budget (optional)<input name="budget" maxLength={80} placeholder="Amount and currency" /></label>
            <label>Deadline (optional)<input type="date" name="deadline" /></label>
          </div>
          <div className="actions">
            <button className="button" type="submit" value="whatsapp">Continue on WhatsApp</button>
            <button className="button secondary" type="submit" value="email">Continue by email</button>
          </div>
        </form>
      </section>

      <section id="contact" className="section shell">
        <div className="contact">
          <div>
            <p className="eyebrow">CONTACT</p>
            <h2>Tell us what you want to build.</h2>
            <div className="actions">
              <a className="button" href={whatsapp}>Message us on WhatsApp</a>
              <a className="button secondary" href={'mailto:' + email}>Email us</a>
            </div>
          </div>
          <address>
            <a href={'mailto:' + email}>{email}</a>
            <a href="tel:+8801609171025">+880 1609-171025</a>
            <p>House 62, Road 03, Block B<br />Niketan, Gulshan 1, Dhaka 1212</p>
          </address>
        </div>
      </section>
    </main>
    <footer className="shell footer"><Brand /><span>Build. Automate. Grow.</span></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
