import { useState } from 'react'
import { ArrowRight, BookOpen, GraduationCap, Users, MessageCircle, BarChart3, Wallet, CalendarDays, ClipboardCheck, ShieldCheck, School, ChevronDown, Menu, X, Check } from 'lucide-react'
import './LandingPage.css'

type Props = { onLogin: () => void; onSignup: () => void }

const prices = {
  private: [{ name: 'Basic', price: '18,000', detail: 'Essential school administration' }, { name: 'Standard', price: '24,000', detail: 'More tools for a growing school' }, { name: 'Premium', price: '30,000', detail: 'A fuller connected school experience' }, { name: 'Super', price: '36,000', detail: 'The complete platform package' }],
  public: [{ name: 'Basic', price: '10,000', detail: 'Essential school administration' }, { name: 'Standard', price: '15,000', detail: 'More tools for a growing school' }, { name: 'Premium', price: '20,000', detail: 'A fuller connected school experience' }, { name: 'Super', price: '25,000', detail: 'The complete platform package' }],
}

const faqs = [
  ['Which school levels does Eugene EduTech support?', 'Eugene EduTech is designed for Kenyan primary and junior school learning stages, from PP1 through Grade 9.'],
  ['Can more than one school use the platform?', 'Yes. Eugene EduTech is designed to support multiple schools under a central platform administrator. Each school has its own workspace and records.'],
  ['Do teachers have their own access?', 'Yes. Staff access is role-based, so teachers and other school staff only see the modules assigned to their roles.'],
  ['Can parents access school information?', 'Yes. Schools can create parent accounts so parents can access the available parent portal information and school announcements.'],
  ['How do we register our school?', 'Create an account, sign in, and submit your school registration application. The platform administrator reviews applications.'],
]

export default function LandingPage({ onLogin, onSignup }: Props) {
  const [schoolCategory, setSchoolCategory] = useState<'private' | 'public'>('private')
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const selectedPrices = prices[schoolCategory]

  const go = (action: () => void) => { setMenuOpen(false); action() }

  return <div className="public-site">
    <header className="public-header">
      <a className="public-brand" href="#home" aria-label="Eugene EduTech home">
        <img src="/smart-minds/smart-minds-logo.svg" alt="Eugene EduTech" />
      </a>
      <button className="public-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'public-nav open' : 'public-nav'}>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="#learning" onClick={() => setMenuOpen(false)}>CBC learning</a>
        <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
        <a href="#faqs" onClick={() => setMenuOpen(false)}>FAQs</a>
        <button className="public-nav-login" onClick={() => go(onLogin)}>Sign in</button>
        <button className="public-nav-cta" onClick={() => go(onSignup)}>Get started <ArrowRight /></button>
      </nav>
    </header>

    <main id="home">
      <section className="public-hero">
        <div className="public-hero-copy">
          <span className="public-eyebrow"><School /> All-in-one school management for Kenya</span>
          <h1>Every school.<br />One smarter <span>way forward.</span></h1>
          <p>Bring school administration, CBC learning, learner records and parent communication together in one secure platform.</p>
          <div className="public-hero-actions">
            <button className="public-primary" onClick={onSignup}>Get started <ArrowRight /></button>
            <button className="public-secondary" onClick={onLogin}>Sign in to your school <ArrowRight /></button>
          </div>
          <div className="public-trust-points"><span><Check /> CBC-focused</span><span><Check /> Role-based access</span><span><Check /> Kenya-ready</span></div>
        </div>
        <div className="public-hero-visual" aria-label="Illustrative Eugene EduTech dashboard preview">
          <div className="preview-window">
            <div className="preview-top"><span className="preview-mark">E</span><b>Eugene EduTech</b><span className="preview-status">School workspace</span></div>
            <div className="preview-body">
              <aside className="preview-sidebar"><i></i><i></i><i></i><i></i><i></i><i></i></aside>
              <div className="preview-content">
                <div className="preview-heading"><div><small>WELCOME TO YOUR SCHOOL</small><b>School overview</b></div><span>Academic year</span></div>
                <div className="preview-stats"><div><GraduationCap /><small>Learners</small><b>Student records</b></div><div><Users /><small>Staff</small><b>Team access</b></div><div><Wallet /><small>Finance</small><b>Fee tracking</b></div></div>
                <div className="preview-lower"><div className="preview-chart"><b>School activity</b><div className="chart-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div className="preview-tasks"><b>Quick access</b><span>Attendance</span><span>Assessments</span><span>Reports</span></div></div>
              </div>
            </div>
          </div>
          <div className="preview-note"><ShieldCheck /> Secure, organised school records</div>
        </div>
      </section>

      <section className="public-feature-strip" id="features">
        <article><span className="feature-icon blue"><GraduationCap /></span><div><h3>Academic management</h3><p>Organise CBC learning, assessments, class records and learner progress.</p></div></article>
        <article><span className="feature-icon green"><Users /></span><div><h3>School operations</h3><p>Manage admissions, learners, staff, attendance, fees and timetables.</p></div></article>
        <article><span className="feature-icon violet"><MessageCircle /></span><div><h3>Parent communication</h3><p>Keep families informed through parent access and school announcements.</p></div></article>
        <article><span className="feature-icon orange"><BarChart3 /></span><div><h3>Reports & insights</h3><p>Bring school records together for clearer reporting and follow-up.</p></div></article>
      </section>

      <section className="public-band">
        <p className="public-section-kicker">One school. One connected platform.</p>
        <h2>Less administration.<br />More time for learning.</h2>
        <p className="public-section-lead">From learner registration to daily attendance and fee records, keep essential school operations in one place.</p>
        <div className="public-band-list">
          <article><span><Users /></span><div><h3>Students & staff</h3><p>Keep learner profiles, staff records, roles and class assignments organised.</p></div></article>
          <article><span><Wallet /></span><div><h3>Fees & statements</h3><p>Track fee structures, payments, balances and school fee reports.</p></div></article>
          <article><span><CalendarDays /></span><div><h3>Attendance & timetables</h3><p>Support daily attendance and a structured school timetable.</p></div></article>
          <article><span><ClipboardCheck /></span><div><h3>Assessments & reporting</h3><p>Connect CBC assessment records, examinations and learner progress.</p></div></article>
        </div>
      </section>

      <section className="public-learning" id="learning">
        <p className="public-section-kicker">Built around every learner</p>
        <h2>CBC learning, from the early years to Grade 9.</h2>
        <p className="public-section-lead">A connected platform for the learning stages supported by your school.</p>
        <div className="learning-grid">
          <article><span className="learning-icon peach"><BookOpen /></span><small>PP1 – PP2</small><h3>Pre-Primary</h3><p>Organise early learner records and school activities.</p></article>
          <article><span className="learning-icon mint"><BookOpen /></span><small>Grades 1 – 3</small><h3>Lower Primary</h3><p>Keep learning areas, assessments and progress together.</p></article>
          <article><span className="learning-icon sky"><BookOpen /></span><small>Grades 4 – 6</small><h3>Upper Primary</h3><p>Manage learning records and reporting across classes.</p></article>
          <article><span className="learning-icon lilac"><BookOpen /></span><small>Grades 7 – 9</small><h3>Junior School</h3><p>Organise subject teaching, timetables and learner records.</p></article>
        </div>
      </section>

      <section className="public-community">
        <p className="public-section-kicker">A connected school community</p>
        <h2>Useful access for the people who make school work.</h2>
        <div className="community-grid">
          <article><School /><h3>School administrators</h3><p>Oversee school operations, records and reporting.</p><button onClick={onLogin}>Open sign in <ArrowRight /></button></article>
          <article><GraduationCap /><h3>Teachers</h3><p>Access the academic and classroom tools assigned to your role.</p><button onClick={onLogin}>Open sign in <ArrowRight /></button></article>
          <article><Users /><h3>Parents</h3><p>Access available learner information and school announcements.</p><button onClick={onLogin}>Parent sign in <ArrowRight /></button></article>
        </div>
      </section>

      <section className="public-pricing" id="pricing">
        <p className="public-section-kicker">A plan for your school</p>
        <h2>Powerful tools. Clear annual pricing.</h2>
        <p className="public-section-lead">Annual subscription plans in Kenyan shillings.</p>
        <div className="pricing-switch" role="group" aria-label="School category">
          <button className={schoolCategory === 'private' ? 'active' : ''} onClick={() => setSchoolCategory('private')}>Private schools</button>
          <button className={schoolCategory === 'public' ? 'active' : ''} onClick={() => setSchoolCategory('public')}>Public schools</button>
        </div>
        <div className="pricing-grid">
          {selectedPrices.map((plan, index) => <article className={index === 2 ? 'price-card featured' : 'price-card'} key={plan.name}>
            {index === 2 && <span className="price-popular">Popular choice</span>}
            <h3>{plan.name}</h3><p>{plan.detail}</p>
            <div className="price-amount"><small>KES</small><strong>{plan.price}</strong></div><span className="price-period">per year</span>
            <ul><li><Check /> School management tools</li><li><Check /> Role-based staff access</li><li><Check /> School records and reporting</li></ul>
            <button onClick={onSignup}>Choose {plan.name} <ArrowRight /></button>
          </article>)}
        </div>
        <p className="pricing-footnote">The selected package and school category determine the annual subscription fee shown during school registration.</p>
      </section>

      <section className="public-faq" id="faqs">
        <div><p className="public-section-kicker">A little more clarity</p><h2>Your questions, answered.</h2><p>Need help getting started? Contact the Eugene EduTech team.</p><button className="faq-contact" onClick={onLogin}>Sign in for support <ArrowRight /></button></div>
        <div className="faq-list">{faqs.map(([question, answer], index) => <article key={question} className={openFaq === index ? 'expanded' : ''}><button onClick={() => setOpenFaq(openFaq === index ? null : index)}>{question}<ChevronDown /></button>{openFaq === index && <p>{answer}</p>}</article>)}</div>
      </section>

      <section className="public-final-cta"><p className="public-section-kicker">Your school. Better connected.</p><h2>Make more room for learning.</h2><p>Bring your school records and everyday operations together with Eugene EduTech.</p><button className="public-primary" onClick={onSignup}>Get started <ArrowRight /></button></section>
    </main>

    <footer className="public-footer">
      <div className="footer-main"><img src="/smart-minds/smart-minds-logo.svg" alt="Eugene EduTech" /><p>Connected schools. Confident teachers. Brighter futures.</p><button onClick={onLogin}>Sign in <ArrowRight /></button></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Eugene EduTech. All rights reserved.</span><div><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faqs">FAQs</a><button onClick={onLogin}>Login</button></div><small>Developed by Eugene Media Graphix</small></div>
    </footer>
  </div>
}
