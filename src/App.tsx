import { useState } from 'react'

type Role = 'customer' | 'barber'
type CustomerTab = 'home' | 'bookings' | 'services' | 'profile'
type BarberTab = 'schedule' | 'customers' | 'analytics' | 'profile'

const avatarJohn =
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=400&q=85'
const avatarAndre =
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85'
const avatarMarco =
  'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=300&q=85'
const avatarLuis =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=85'

const services = [
  {
    name: 'Signature Haircut',
    short: 'Haircut',
    desc: 'A precision cut tailored to your face shape, style, and everyday routine.',
    time: '45 min',
    price: '$24',
    image:
      'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Skin Fade',
    short: 'Fade',
    desc: 'A seamless, razor-sharp blend from skin to your chosen length.',
    time: '50 min',
    price: '$28',
    image:
      'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Beard Sculpt',
    short: 'Beard Trim',
    desc: 'Shape, line-up, hot towel, and conditioning for a polished finish.',
    time: '25 min',
    price: '$16',
    image:
      'https://images.unsplash.com/photo-1621605810052-809d16911b70?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'The Full Service',
    short: 'Cut + Beard',
    desc: 'Our complete haircut and beard ritual with hot towel treatment.',
    time: '75 min',
    price: '$38',
    image:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=85',
  },
]

function Icon({
  name,
  size = 20,
  strokeWidth = 1.8,
}: {
  name: string
  size?: number
  strokeWidth?: number
}) {
  const paths: Record<string, React.ReactNode> = {
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    scissors: <><circle cx="6" cy="7" r="3" /><circle cx="6" cy="17" r="3" /><path d="m8.6 8.5 11.4 7M8.6 15.5 20 8" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c.8-4 3.5-6 8-6s7.2 2 8 6" /></>,
    users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.5-3.5 2.8-5.3 6.5-5.3s6 1.8 6.5 5.3M16 5.2a3.5 3.5 0 0 1 0 6.6M17 15c2.6.4 4.1 2 4.5 5" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    search: <><circle cx="10.8" cy="10.8" r="7.2" /><path d="m16 16 5 5" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    back: <path d="m15 18-6-6 6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    star: <path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.8L12 3Z" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    card: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19M6 15h4" /></>,
    wallet: <><path d="M4 6h14a2 2 0 0 1 2 2v11H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h11" /><path d="M15 11h7v5h-7a2.5 2.5 0 0 1 0-5Z" /></>,
    shop: <><path d="M4 10v11h16V10M2 10l2-6h16l2 6" /><path d="M8 21v-6h8v6M4 10c0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
    edit: <><path d="m14 5 5 5M4 20l3.5-.8L20 6.7 16.3 3 4.8 14.5 4 20Z" /></>,
    logout: <><path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <div className={`logo ${compact ? 'logo-compact' : ''}`}>
      <div className="logo-mark"><Icon name="scissors" size={compact ? 25 : 32} /></div>
      <div>
        <div className={`logo-name ${light ? 'text-white' : ''}`}>Fade &amp; <span>Cut</span></div>
        <div className={`logo-sub ${light ? 'text-white/55' : ''}`}>BARBERSHOP</div>
      </div>
    </div>
  )
}

function Auth({ onLogin }: { onLogin: (role: Role) => void }) {
  const [signup, setSignup] = useState(false)
  const [role, setRole] = useState<Role>('customer')
  const [showPassword, setShowPassword] = useState(false)
  return (
    <main className="auth-screen">
      <div className="auth-overlay" />
      <section className="auth-card">
        <div className="auth-logo"><Logo light /></div>
        <div className="auth-copy">
          <p className="eyebrow">{signup ? 'JOIN THE CLUB' : 'WELCOME BACK'}</p>
          <h1>{signup ? 'Create your account' : 'Ready for a fresh cut?'}</h1>
          <p>{signup ? 'Premium grooming is only a few taps away.' : 'Book your next cut with ease.'}</p>
        </div>
        {signup && (
          <div className="role-picker" aria-label="Choose account type">
            <button className={role === 'customer' ? 'active' : ''} onClick={() => setRole('customer')}>
              <Icon name="user" size={17} /> Customer
            </button>
            <button className={role === 'barber' ? 'active' : ''} onClick={() => setRole('barber')}>
              <Icon name="scissors" size={17} /> Barber
            </button>
          </div>
        )}
        {signup && <label className="field"><span>Full Name</span><input placeholder="Your full name" /></label>}
        <label className="field"><span>Email Address</span><input type="email" placeholder="hello@example.com" /></label>
        <label className="field">
          <span>Password</span>
          <div className="password-wrap">
            <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" />
            <button onClick={() => setShowPassword(!showPassword)} aria-label="Show or hide password"><Icon name="eye" size={18} /></button>
          </div>
        </label>
        {!signup && <button className="forgot">Forgot password?</button>}
        <button className="primary-btn auth-submit" onClick={() => onLogin(role)}>
          {signup ? 'Create Account' : 'Log In'} <Icon name="arrow" size={18} />
        </button>
        {!signup && (
          <>
            <div className="divider"><span>or continue with</span></div>
            <div className="social-row">
              <button aria-label="Continue with Google"><b>G</b></button>
              <button aria-label="Continue with Apple"><b>●</b></button>
              <button aria-label="Continue with Facebook"><b>f</b></button>
            </div>
            <p className="demo-note">
              Demo access:
              <button onClick={() => onLogin('customer')}>Customer</button>
              <span>·</span>
              <button onClick={() => onLogin('barber')}>Barber</button>
            </p>
          </>
        )}
        <p className="auth-toggle">
          {signup ? 'Already have an account?' : 'New to Fade & Cut?'}
          <button onClick={() => setSignup(!signup)}>{signup ? 'Log In' : 'Sign Up'}</button>
        </p>
      </section>
    </main>
  )
}

function CustomerNav({ tab, setTab }: { tab: CustomerTab; setTab: (tab: CustomerTab) => void }) {
  const items: [CustomerTab, string, string][] = [
    ['home', 'home', 'Home'],
    ['bookings', 'calendar', 'Bookings'],
    ['services', 'scissors', 'Services'],
    ['profile', 'user', 'Profile'],
  ]
  return <nav className="bottom-nav">{items.map(([value, icon, label]) => <button key={value} className={tab === value ? 'active' : ''} onClick={() => setTab(value)}><Icon name={icon} size={21} /><span>{label}</span></button>)}</nav>
}

function AppHeader({ title, back, onBack, dark = false }: { title?: string; back?: boolean; onBack?: () => void; dark?: boolean }) {
  return <header className={`app-header ${dark ? 'dark' : ''}`}>
    {back ? <button className="icon-btn" onClick={onBack}><Icon name="back" /></button> : <Logo compact light={dark} />}
    {title && <h2>{title}</h2>}
    <button className="icon-btn notification"><Icon name="bell" /><i /></button>
  </header>
}

function CustomerHome({ navigate }: { navigate: (to: CustomerTab | 'booking') => void }) {
  return <div className="screen">
    <AppHeader />
    <section className="content home-content">
      <div className="hello-row"><div><p>GOOD MORNING</p><h1>Hello, Customer!</h1><span>Ready for a fresh cut?</span></div><button className="avatar-small"><Icon name="user" /></button></div>
      <div className="search"><Icon name="search" size={19} /><input placeholder="Search services..." /><button><Icon name="scissors" size={18} /></button></div>
      <div className="promo">
        <div><p>NEW LOOK, NEW ENERGY</p><h2>Look Good.<br /><em>Feel Confident.</em></h2><button onClick={() => navigate('booking')}>Book Now <Icon name="arrow" size={16} /></button></div>
        <img src={avatarJohn} alt="Barber at Fade & Cut" />
        <div className="promo-glow" />
      </div>
      <SectionTitle title="Our Services" onClick={() => navigate('services')} />
      <div className="service-shortcuts">
        {services.map((service, i) => <button key={service.name} onClick={() => navigate('booking')}><span className={`service-icon tone-${i}`}><Icon name={i === 2 ? 'scissors' : i === 3 ? 'user' : 'scissors'} size={23} /></span><b>{service.short}</b><small>{service.time}</small></button>)}
      </div>
      <SectionTitle title="Our Barbers" onClick={() => navigate('booking')} />
      <div className="barber-row">
        {[[avatarJohn, 'John', 'Master Barber'], [avatarAndre, 'Andre', 'Fade Expert'], [avatarMarco, 'Marco', 'Stylist'], [avatarLuis, 'Luis', 'Barber']].map(([img, name, title]) => <button key={name}><img src={img} alt={name} /><b>{name}</b><span>{title}</span></button>)}
      </div>
      <div className="shop-card"><span><Icon name="shop" /></span><div><b>Fade & Cut Downtown</b><p>Open today · 9:00 AM – 7:00 PM</p></div><Icon name="chevron" size={18} /></div>
    </section>
  </div>
}

function SectionTitle({ title, onClick }: { title: string; onClick?: () => void }) {
  return <div className="section-title"><h2>{title}</h2><button onClick={onClick}>See all <Icon name="arrow" size={15} /></button></div>
}

function Services({ onSelect }: { onSelect: (index: number) => void }) {
  return <div className="screen"><AppHeader title="Services" /><section className="content services-page">
    <p className="page-intro">Choose your service</p><h1>Crafted for your best look.</h1>
    <div className="category-pills"><button className="active">All</button><button>Hair</button><button>Beard</button><button>Packages</button></div>
    <div className="service-list">{services.map((service, index) => <button className="service-card" key={service.name} onClick={() => onSelect(index)}>
      <img src={service.image} alt="" /><div><div className="service-card-head"><h3>{service.name}</h3><b>{service.price}</b></div><p>{service.desc}</p><span><Icon name="clock" size={14} />{service.time}</span></div><Icon name="chevron" size={18} />
    </button>)}</div>
  </section></div>
}

function ServiceDetail({ index, onBack, onBook }: { index: number; onBack: () => void; onBook: () => void }) {
  const service = services[index]
  return <div className="screen detail-screen">
    <div className="detail-hero"><img src={service.image} alt={service.name} /><button className="floating-back" onClick={onBack}><Icon name="back" /></button><span className="detail-label">SIGNATURE SERVICE</span></div>
    <section className="detail-sheet"><div className="detail-title"><div><h1>{service.name}</h1><p>Premium grooming experience</p></div><strong>{service.price}</strong></div>
      <div className="detail-meta"><span><Icon name="clock" />{service.time}</span><span><Icon name="star" />4.9 (248 reviews)</span></div>
      <h3>About this service</h3><p>{service.desc} Your barber begins with a personal consultation, then finishes every detail with a clean neckline and our signature styling treatment.</p>
      <h3>What’s included</h3><ul><li><Icon name="check" />Personal style consultation</li><li><Icon name="check" />Precision cut and detailing</li><li><Icon name="check" />Wash, finish, and styling</li></ul>
    </section><div className="sticky-cta"><button className="primary-btn" onClick={onBook}>Book This Service <Icon name="arrow" /></button></div>
  </div>
}

function Booking({ onBack, onPay }: { onBack: () => void; onPay: () => void }) {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(1)
  const [barber, setBarber] = useState(0)
  const [date, setDate] = useState(1)
  const [time, setTime] = useState('1:00 PM')
  const barbers = [[avatarJohn, 'John Reyes', 'Master Barber'], [avatarAndre, 'Andre Cole', 'Fade Expert'], [avatarMarco, 'Marco Diaz', 'Senior Barber']]
  const dates = [['Mon', '24'], ['Tue', '25'], ['Wed', '26'], ['Thu', '27'], ['Fri', '28']]
  return <div className="screen booking-screen"><AppHeader title="Book Appointment" back onBack={onBack} />
    <div className="stepper">{['Service', 'Barber', 'Date & Time', 'Confirm'].map((label, i) => <div className={step >= i + 1 ? 'active' : ''} key={label}><span>{step > i + 1 ? <Icon name="check" size={13} /> : i + 1}</span><small>{label}</small></div>)}</div>
    <section className="content booking-content">
      {step === 1 && <><p className="eyebrow red">STEP 1 OF 4</p><h1>Choose a service</h1><p className="muted">What can we do for you today?</p><div className="select-list">{services.map((s, i) => <button className={selectedService === i ? 'selected' : ''} onClick={() => setSelectedService(i)} key={s.name}><img src={s.image} alt="" /><div><b>{s.name}</b><span><Icon name="clock" size={14} /> {s.time}</span></div><strong>{s.price}</strong><i /></button>)}</div></>}
      {step === 2 && <><p className="eyebrow red">STEP 2 OF 4</p><h1>Choose your barber</h1><p className="muted">Pick a specialist or choose anyone available.</p><div className="select-list barber-select"><button className={barber === -1 ? 'selected' : ''} onClick={() => setBarber(-1)}><span className="any-barber"><Icon name="users" /></span><div><b>Any available barber</b><span>First available professional</span></div><i /></button>{barbers.map((b, i) => <button className={barber === i ? 'selected' : ''} onClick={() => setBarber(i)} key={b[1]}><img src={b[0]} alt="" /><div><b>{b[1]}</b><span>{b[2]} · <em>★ 4.9</em></span></div><i /></button>)}</div></>}
      {step === 3 && <><p className="eyebrow red">STEP 3 OF 4</p><h1>Choose date & time</h1><p className="muted">November 2025</p><div className="date-row">{dates.map((d, i) => <button className={date === i ? 'selected' : ''} onClick={() => setDate(i)} key={d[1]}><span>{d[0]}</span><b>{d[1]}</b><small>Nov</small></button>)}</div><div className="availability-head"><h3>Available times</h3><span><i /> 6 slots</span></div><div className="time-grid">{['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM'].map(t => <button className={time === t ? 'selected' : ''} onClick={() => setTime(t)} key={t}>{t}</button>)}</div><div className="selected-barber-card"><img src={barber < 0 ? avatarJohn : barbers[barber][0]} alt="" /><div><small>YOUR BARBER</small><b>{barber < 0 ? 'Best available' : barbers[barber][1]}</b><span>{barber < 0 ? 'Matched at confirmation' : barbers[barber][2]} · ★ 4.9</span></div><button onClick={() => setStep(2)}>Change</button></div></>}
      {step === 4 && <><p className="eyebrow red">STEP 4 OF 4</p><h1>Review your booking</h1><p className="muted">Make sure everything looks right.</p><div className="summary-card"><div className="summary-service"><img src={services[selectedService].image} alt="" /><div><small>SERVICE</small><b>{services[selectedService].name}</b><span>{services[selectedService].time}</span></div><strong>{services[selectedService].price}</strong></div><hr /><div className="summary-line"><Icon name="user" /><span>Barber</span><b>{barber < 0 ? 'Any available' : barbers[barber][1]}</b></div><div className="summary-line"><Icon name="calendar" /><span>Date</span><b>Tue, Nov 25</b></div><div className="summary-line"><Icon name="clock" /><span>Time</span><b>{time}</b></div></div><div className="notice"><Icon name="calendar" /><p><b>Free cancellation</b><br />Cancel up to 4 hours before your appointment.</p></div></>}
    </section>
    <div className="sticky-cta booking-action">{step > 1 && <button className="back-text" onClick={() => setStep(step - 1)}>Back</button>}<button className="primary-btn" onClick={() => step < 4 ? setStep(step + 1) : onPay()}>{step === 4 ? 'Continue to Payment' : 'Continue'} <Icon name="arrow" /></button></div>
  </div>
}

function Payment({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [method, setMethod] = useState('wallet')
  return <div className="screen"><AppHeader title="Payment" back onBack={onBack} /><section className="content payment-page"><p className="eyebrow red">ALMOST THERE</p><h1>Confirm & pay</h1><div className="summary-card compact"><div className="summary-service"><img src={services[1].image} alt="" /><div><small>YOUR APPOINTMENT</small><b>Skin Fade</b><span>Tue, Nov 25 · 1:00 PM</span></div></div><div className="barber-inline"><img src={avatarJohn} alt="" /><span>with <b>John Reyes</b></span></div><hr /><div className="total-row"><span>Total</span><b>$28.00</b></div></div>
    <h3 className="method-title">Payment method</h3><div className="payment-methods">
      {[['wallet', 'wallet', 'E-Wallet / GCash', 'Instant & secure'], ['card', 'card', 'Credit / Debit Card', 'Visa, Mastercard'], ['shop', 'shop', 'Pay at Shop', 'Cash or card at your visit']].map(([id, icon, title, sub]) => <button className={method === id ? 'selected' : ''} onClick={() => setMethod(id)} key={id}><span><Icon name={icon} /></span><div><b>{title}</b><small>{sub}</small></div><i /></button>)}
    </div><div className="secure-note"><Icon name="check" size={16} /> Your payment details are secure and encrypted.</div></section><div className="sticky-cta"><button className="primary-btn" onClick={onDone}>Pay & Confirm · $28 <Icon name="arrow" /></button></div></div>
}

function Confirmation({ onBookings }: { onBookings: () => void }) {
  return <div className="screen confirmation"><div className="confirmation-top"><Logo compact light /><div className="success-ring"><span><Icon name="check" size={42} strokeWidth={2.4} /></span></div><p className="eyebrow">BOOKING CONFIRMED</p><h1>You’re all set.</h1><p>We’ve saved your spot. See you at the shop!</p></div><div className="ticket"><div className="ticket-notch left" /><div className="ticket-notch right" /><small>TUESDAY, NOVEMBER 25</small><strong>1:00 PM</strong><hr /><div><img src={avatarJohn} alt="" /><span>Skin Fade<small>with John Reyes · 50 min</small></span><b>$28</b></div><p><Icon name="shop" /> Fade & Cut Downtown<br /><small>124 King Street, Main District</small></p></div><div className="confirmation-actions"><button className="primary-btn" onClick={onBookings}>View My Bookings</button><button className="secondary-btn">Add to Calendar</button></div></div>
}

function Bookings() {
  const [filter, setFilter] = useState('Upcoming')
  return <div className="screen"><AppHeader title="My Bookings" /><section className="content bookings-page"><div className="segmented">{['Upcoming', 'Past'].map(v => <button className={filter === v ? 'active' : ''} onClick={() => setFilter(v)} key={v}>{v}</button>)}</div>
    {filter === 'Upcoming' ? <><p className="list-label">NEXT APPOINTMENT</p><AppointmentCard featured /><p className="list-label">LATER</p><AppointmentCard /></> : <><p className="list-label">NOVEMBER 2025</p><AppointmentCard past /><AppointmentCard past /></>}
  </section></div>
}

function AppointmentCard({ featured, past }: { featured?: boolean; past?: boolean }) {
  return <article className={`appointment-card ${featured ? 'featured' : ''}`}><div className="appointment-date"><span>{featured ? 'NOV' : past ? 'OCT' : 'DEC'}</span><b>{featured ? '25' : past ? '18' : '08'}</b><small>{featured ? 'TUE' : past ? 'SAT' : 'MON'}</small></div><div className="appointment-main"><div><span className={`status ${past ? 'completed' : featured ? 'confirmed' : 'pending'}`}>{past ? 'Completed' : featured ? 'Confirmed' : 'Pending'}</span><small>{featured ? '1:00 PM' : past ? '10:30 AM' : '3:00 PM'}</small></div><h3>{past ? 'Signature Haircut' : 'Skin Fade'}</h3><p>with John Reyes · 50 min</p>{!past && <div className="card-actions"><button>Reschedule</button><button>Cancel</button></div>}</div></article>
}

function CustomerProfile({ onLogout }: { onLogout: () => void }) {
  return <div className="screen"><div className="profile-header"><AppHeader title="Profile" dark /><div className="profile-identity"><div className="profile-photo"><Icon name="user" size={34} /></div><h1>Alex Morgan</h1><p>alex.morgan@example.com</p><span>MEMBER SINCE 2024</span></div></div><section className="content profile-content"><button className="profile-row"><span><Icon name="user" /></span><div><b>Personal Information</b><small>Name, email, and phone</small></div><Icon name="chevron" /></button><button className="profile-row"><span><Icon name="scissors" /></span><div><b>Grooming Preferences</b><small>Styles and preferred barber</small></div><Icon name="chevron" /></button><button className="profile-row"><span><Icon name="card" /></span><div><b>Payment Methods</b><small>Manage saved cards</small></div><Icon name="chevron" /></button><button className="profile-row"><span><Icon name="bell" /></span><div><b>Notifications</b><small>Reminders and promotions</small></div><Icon name="chevron" /></button><button className="logout-row" onClick={onLogout}><Icon name="logout" />Log Out</button><p className="version">Fade & Cut · Version 1.0</p></section></div>
}

function CustomerApp({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<CustomerTab>('home')
  const [overlay, setOverlay] = useState<'service' | 'booking' | 'payment' | 'confirmation' | null>(null)
  const [serviceIndex, setServiceIndex] = useState(0)
  const navigate = (to: CustomerTab | 'booking') => { if (to === 'booking') setOverlay('booking'); else setTab(to) }
  if (overlay === 'service') return <ServiceDetail index={serviceIndex} onBack={() => setOverlay(null)} onBook={() => setOverlay('booking')} />
  if (overlay === 'booking') return <Booking onBack={() => setOverlay(null)} onPay={() => setOverlay('payment')} />
  if (overlay === 'payment') return <Payment onBack={() => setOverlay('booking')} onDone={() => setOverlay('confirmation')} />
  if (overlay === 'confirmation') return <Confirmation onBookings={() => { setOverlay(null); setTab('bookings') }} />
  return <div className="app-shell">{tab === 'home' && <CustomerHome navigate={navigate} />}{tab === 'services' && <Services onSelect={(i) => { setServiceIndex(i); setOverlay('service') }} />}{tab === 'bookings' && <Bookings />}{tab === 'profile' && <CustomerProfile onLogout={onLogout} />}<CustomerNav tab={tab} setTab={setTab} /></div>
}

function BarberNav({ tab, setTab }: { tab: BarberTab; setTab: (t: BarberTab) => void }) {
  const items: [BarberTab, string, string][] = [['schedule', 'calendar', 'Schedule'], ['customers', 'users', 'Customers'], ['analytics', 'chart', 'Analytics'], ['profile', 'user', 'Profile']]
  return <nav className="bottom-nav barber-nav">{items.map(([value, icon, label]) => <button className={tab === value ? 'active' : ''} onClick={() => setTab(value)} key={value}><Icon name={icon} size={21} /><span>{label}</span></button>)}</nav>
}

const scheduleItems = [
  { time: '09:00', meridiem: 'AM', name: 'Mark Santos', service: 'Fade + Beard Trim', status: 'confirmed' },
  { time: '10:30', meridiem: 'AM', name: 'Ethan Lee', service: 'Signature Haircut', status: 'pending' },
  { time: '01:00', meridiem: 'PM', name: 'Alex Morgan', service: 'Skin Fade', status: 'confirmed' },
  { time: '03:30', meridiem: 'PM', name: 'Noah Williams', service: 'The Full Service', status: 'confirmed' },
]

function BarberHeader({ simple }: { simple?: boolean }) {
  return <div className={`barber-header ${simple ? 'simple' : ''}`}><div className="barber-header-top"><button className="icon-btn"><Icon name="menu" /></button>{simple ? <Logo light compact /> : <><div className="barber-person"><img src={avatarJohn} alt="" /><div><span>GOOD MORNING</span><b>John Reyes</b><small><i /> Online · Master Barber</small></div></div></>}<button className="icon-btn"><Icon name="calendar" /></button></div>{!simple && <div className="schedule-title"><div><p>MY WORKDAY</p><h1>My Schedule</h1></div><span>Tue, Nov 25</span></div>}</div>
}

function Schedule({ onManage }: { onManage: () => void }) {
  const [filter, setFilter] = useState('Today')
  const [selected, setSelected] = useState<number | null>(null)
  const [states, setStates] = useState(scheduleItems)
  const updateStatus = (status: string) => { if (selected === null) return; setStates(states.map((item, i) => i === selected ? { ...item, status } : item)); setSelected(null) }
  return <div className="screen barber-screen"><BarberHeader /><section className="barber-sheet"><div className="segmented barber-segmented">{['Today', 'Upcoming', 'Calendar'].map(v => <button className={filter === v ? 'active' : ''} onClick={() => setFilter(v)} key={v}>{v}</button>)}</div><div className="day-overview"><div><b>Tuesday</b><span>November 25, 2025</span></div><p><strong>4</strong> appointments</p></div><div className="timeline">{states.map((a, i) => <button className="schedule-item" key={a.time} onClick={() => setSelected(i)}><div className="time"><b>{a.time}</b><span>{a.meridiem}</span></div><i className={`timeline-dot ${a.status}`} /><div className="schedule-card"><div><h3>{a.name}</h3><span className={`status ${a.status}`}>{a.status}</span></div><p><Icon name="scissors" size={14} />{a.service}</p><small><Icon name="clock" size={13} /> 50 min</small></div></button>)}</div><button className="manage-btn" onClick={onManage}><Icon name="calendar" />Manage Availability<Icon name="chevron" size={18} /></button></section>
    {selected !== null && <div className="modal-wrap" onClick={() => setSelected(null)}><div className="action-sheet" onClick={e => e.stopPropagation()}><div className="modal-handle" /><span className={`status ${states[selected].status}`}>{states[selected].status}</span><h2>{states[selected].name}</h2><p>{states[selected].service} · {states[selected].time} {states[selected].meridiem}</p><button className="primary-btn" onClick={() => updateStatus(states[selected].status === 'confirmed' ? 'completed' : 'confirmed')}>{states[selected].status === 'confirmed' ? 'Mark as Complete' : 'Accept & Confirm'}</button><button className="secondary-btn danger" onClick={() => updateStatus('cancelled')}>Cancel Appointment</button></div></div>}
  </div>
}

function Availability({ onBack }: { onBack: () => void }) {
  const [days, setDays] = useState([true, true, true, true, true, false, false])
  const [slots, setSlots] = useState([true, true, false, true, true, true])
  return <div className="screen"><AppHeader title="Manage Availability" back onBack={onBack} /><section className="content availability-page"><div className="availability-banner"><Icon name="calendar" /><div><b>Your weekly availability</b><p>Changes update booking slots instantly.</p></div></div><h3>Working days</h3><div className="day-settings">{['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d, i) => <div key={d}><span><b>{d}</b><small>{days[i] ? '9:00 AM – 5:00 PM' : 'Not working'}</small></span><button className={`toggle ${days[i] ? 'on' : ''}`} onClick={() => setDays(days.map((v, j) => j === i ? !v : v))}><i /></button></div>)}</div><div className="slot-header"><div><h3>Tuesday time slots</h3><p>Tap a slot to block it off.</p></div><button><Icon name="plus" size={17} /> Add</button></div><div className="slot-list">{['9:00 – 10:00 AM', '10:00 – 11:00 AM', '11:00 AM – 12:00 PM', '1:00 – 2:00 PM', '2:00 – 3:00 PM', '3:00 – 5:00 PM'].map((s, i) => <button className={slots[i] ? 'open' : ''} onClick={() => setSlots(slots.map((v, j) => j === i ? !v : v))} key={s}><span><i />{s}</span><b>{slots[i] ? 'Open' : 'Blocked'}</b></button>)}</div></section><div className="sticky-cta"><button className="primary-btn" onClick={onBack}>Save Availability</button></div></div>
}

function Customers() {
  return <div className="screen"><BarberHeader simple /><section className="content inner-page"><p className="eyebrow red">CLIENT BOOK</p><h1>Your Customers</h1><div className="search"><Icon name="search" /><input placeholder="Search customers..." /></div><p className="list-label">RECENT CLIENTS</p>{[['Mark Santos', '12 visits · Last cut today', avatarAndre], ['Alex Morgan', '8 visits · Last cut Nov 5', avatarMarco], ['Ethan Lee', '4 visits · Last cut Oct 28', avatarLuis]].map(([n, d, a]) => <button className="customer-row" key={n}><img src={a} alt="" /><div><b>{n}</b><span>{d}</span></div><Icon name="chevron" /></button>)}</section></div>
}

function Analytics() {
  const bars = [38, 62, 48, 78, 92, 68, 43]
  return <div className="screen"><BarberHeader simple /><section className="content inner-page analytics"><p className="eyebrow red">PERFORMANCE</p><h1>Your Analytics</h1><div className="metric-grid"><div><span>THIS WEEK</span><b>24</b><small>Completed cuts <em>+12%</em></small></div><div><span>REVENUE</span><b>$672</b><small>Avg. $28 / booking</small></div></div><div className="chart-card"><div><h3>Weekly activity</h3><span>Nov 19–25</span></div><div className="bar-chart">{bars.map((h, i) => <div key={i}><i style={{ height: `${h}%` }} className={i === 4 ? 'active' : ''} /><span>{['W', 'T', 'F', 'S', 'S', 'M', 'T'][i]}</span></div>)}</div></div><h3 className="section-heading">Top services</h3>{[['Skin Fade', '10 bookings', '42%'], ['Signature Haircut', '8 bookings', '33%'], ['Beard Sculpt', '6 bookings', '25%']].map((s, i) => <div className="rank-row" key={s[0]}><b>0{i + 1}</b><div><span>{s[0]}</span><small>{s[1]}</small></div><strong>{s[2]}</strong></div>)}</section></div>
}

function BarberProfile({ onLogout }: { onLogout: () => void }) {
  const [online, setOnline] = useState(true)
  return <div className="screen"><div className="barber-profile-top"><AppHeader title="Barber Profile" dark /><img src={avatarJohn} alt="" /><button><Icon name="edit" size={16} /></button><h1>John Reyes</h1><p>Master Barber · 4.9 ★</p></div><section className="content profile-content"><div className="work-status"><span><i className={online ? 'online' : ''} /><div><b>Working status</b><small>{online ? 'Online · Accepting bookings' : 'Offline · Not accepting bookings'}</small></div></span><button className={`toggle ${online ? 'on' : ''}`} onClick={() => setOnline(!online)}><i /></button></div><button className="profile-row"><span><Icon name="edit" /></span><div><b>Edit Professional Profile</b><small>Bio, specialty, and experience</small></div><Icon name="chevron" /></button><button className="profile-row"><span><Icon name="scissors" /></span><div><b>My Services</b><small>Services, durations, and pricing</small></div><Icon name="chevron" /></button><button className="profile-row"><span><Icon name="calendar" /></span><div><b>Availability</b><small>Weekly schedule and time off</small></div><Icon name="chevron" /></button><button className="logout-row" onClick={onLogout}><Icon name="logout" />Log Out</button></section></div>
}

function BarberApp({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<BarberTab>('schedule')
  const [availability, setAvailability] = useState(false)
  if (availability) return <Availability onBack={() => setAvailability(false)} />
  return <div className="app-shell">{tab === 'schedule' && <Schedule onManage={() => setAvailability(true)} />}{tab === 'customers' && <Customers />}{tab === 'analytics' && <Analytics />}{tab === 'profile' && <BarberProfile onLogout={onLogout} />}<BarberNav tab={tab} setTab={setTab} /></div>
}

export default function App() {
  const [role, setRole] = useState<Role | null>(null)
  return <div className="prototype-frame">{!role ? <Auth onLogin={setRole} /> : role === 'customer' ? <CustomerApp onLogout={() => setRole(null)} /> : <BarberApp onLogout={() => setRole(null)} />}</div>
}
