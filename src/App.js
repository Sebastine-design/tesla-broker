import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';

import heroImg from './images/hero.jpg';
import modelSImg from './images/model-s.jpg';
import model3Img from './images/model-3.jpg';
import modelXImg from './images/model-x.jpg';
import modelYImg from './images/model-y.jpg';
import cybertruckImg from './images/cybertruck.jpg';
import roadsterImg from './images/roadster.jpg';
import ChatWidget from './ChatWidget';

const CARS = [
  {id: 'model-s', model: 'Model S', price: '$74,990', range: '405 miles', speed: '1.99s', top: '200 mph', seats: '5', img: modelSImg, tag: 'LUXURY', status: 'Available', color: 'Midnight Silver',
   desc: 'The Model S is built for performance and luxury. With record-setting range and the quickest acceleration on earth, it redefines what a sedan can be.'},
  {id: 'model-3', model: 'Model 3', price: '$40,240', range: '358 miles', speed: '3.1s', top: '162 mph', seats: '5', img: model3Img, tag: 'POPULAR', status: 'Reserved', color: 'Pearl White',
   desc: 'The Model 3 delivers premium performance at an accessible price. Sleek, efficient and packed with technology — the most popular Tesla ever made.'},
  {id: 'model-x', model: 'Model X', price: '$79,990', range: '348 miles', speed: '2.5s', top: '163 mph', seats: '7', img: modelXImg, tag: 'SUV', status: 'Available', color: 'Deep Blue',
   desc: 'The Model X combines SUV practicality with supercar performance. Iconic falcon-wing doors and seating for seven make it the ultimate family vehicle.'},
  {id: 'model-y', model: 'Model Y', price: '$43,990', range: '330 miles', speed: '3.5s', top: '155 mph', seats: '7', img: modelYImg, tag: 'FAMILY', status: 'Sold', color: 'Red Multi-Coat',
   desc: 'The Model Y is the versatile crossover with space for the whole family and their gear. Maximum cargo, maximum range, maximum fun.'},
  {id: 'cybertruck', model: 'Cybertruck', price: '$49,990', range: '340 miles', speed: '2.6s', top: '130 mph', seats: '6', img: cybertruckImg, tag: 'NEW', status: 'Available', color: 'Stainless Steel',
   desc: 'The Cybertruck is built from ultra-hard stainless steel for durability and protection. Better utility than a truck with more performance than a sports car.'},
  {id: 'roadster', model: 'Roadster', price: '$200,000', range: '620 miles', speed: '1.1s', top: '250 mph', seats: '4', img: roadsterImg, tag: 'EXCLUSIVE', status: 'Reserved', color: 'Midnight Silver',
   desc: 'The Roadster is the fastest production car ever built. 0-60 in 1.1 seconds and 620 miles of range. The future of driving, available now.'},
];

function App() {
  const [page, setPage] = useState('landing');
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => { AOS.init({ duration: 1000, once: true }); }, []);

  function openCar(car) {
    setSelectedCar(car);
    setPage('detail');
    window.scrollTo(0, 0);
  }

  if (page === 'landing') return <Landing onLogin={() => setPage('login')} onOpenCar={openCar} />;
  if (page === 'detail') return <CarDetail car={selectedCar} onBack={() => setPage('landing')} />;
  if (page === 'login') return <Login onLogin={() => setPage('dashboard')} onBack={() => setPage('landing')} />;
  if (page === 'dashboard') return <Dashboard onLogout={() => setPage('landing')} />;
}

function saveEnquiry(enquiry) {
  const list = JSON.parse(localStorage.getItem('enquiries')) || [];
  list.unshift({...enquiry, date: new Date().toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}), status: 'New'});
  localStorage.setItem('enquiries', JSON.stringify(list));
}

function Landing({ onLogin, onOpenCar }) {
  return (
    <div style={{fontFamily: "'Segoe UI', sans-serif", margin: 0, padding: 0, background: '#000', color: 'white', overflowX: 'hidden'}}>

      <nav style={navStyle}>
        <h1 style={logoStyle}>TESLA <span style={{color: '#e31937'}}>BROKER</span></h1>
        <div style={{display: 'flex', gap: '32px', alignItems: 'center'}}>
          <a href="#models" style={navLink}>MODELS</a>
          <a href="#contact" style={navLink}>CONTACT</a>
          <button onClick={onLogin} style={loginBtn}>LOGIN</button>
        </div>
      </nav>

      {/* Hero with animated glow */}
      <div className="hero" style={{
        height: '100vh', position: 'relative', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 24px',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.8)), url(${heroImg})`,
        backgroundSize: 'cover', backgroundPosition: 'center', overflow: 'hidden'
      }}>
        <div className="glow"></div>
        <p data-aos="fade-down" style={{color: '#e31937', fontSize: '13px', fontWeight: '700', letterSpacing: '4px', marginBottom: '16px', position: 'relative'}}>PREMIUM TESLA DEALERSHIP</p>
        <h1 data-aos="fade-up" style={{fontSize: '64px', fontWeight: '900', margin: '0 0 24px', lineHeight: '1.1', position: 'relative'}}>
          Drive the<br/><span style={{color: '#e31937'}}>Future</span>
        </h1>
        <p data-aos="fade-up" data-aos-delay="200" style={{color: '#ddd', fontSize: '18px', marginBottom: '48px', maxWidth: '500px', lineHeight: '1.8', position: 'relative'}}>
          Your trusted Tesla broker. We connect you with the best Tesla deals — new and pre-owned at unbeatable prices.
        </p>
        <div data-aos="fade-up" data-aos-delay="400" className="hero-btns" style={{display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', position: 'relative'}}>
          <a href="#models" style={redBtn}>BROWSE MODELS</a>
          <button onClick={onLogin} style={outlineBtn}>GET STARTED</button>
        </div>
      </div>

      {/* Light stats strip */}
      <div style={{background: 'linear-gradient(135deg, #f8f8f8, #ededed)', padding: '60px 40px'}}>
        <div className="hero-stats" style={{display: 'flex', justifyContent: 'center', gap: '80px', flexWrap: 'wrap'}}>
          {[{n: '500+', l: 'CARS SOLD'}, {n: '50+', l: 'IN STOCK'}, {n: '100%', l: 'SATISFACTION'}].map(s => (
            <div key={s.l} data-aos="zoom-in" style={{textAlign: 'center'}}>
              <h3 style={{fontSize: '42px', fontWeight: '900', color: '#e31937', margin: 0}}>{s.n}</h3>
              <p style={{color: '#555', fontSize: '13px', letterSpacing: '2px', marginTop: '4px'}}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Models */}
      <div id="models" style={{padding: '100px 40px', background: '#0a0a0a'}}>
        <div style={{maxWidth: '1000px', margin: '0 auto'}}>
          <p data-aos="fade-up" style={eyebrow}>OUR INVENTORY</p>
          <h2 data-aos="fade-up" style={{fontSize: '42px', fontWeight: '900', marginBottom: '48px'}}>Available <span style={{color: '#e31937'}}>Models</span></h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px'}}>
            {CARS.map((car, i) => (
              <div key={car.id} data-aos="fade-up" data-aos-delay={i * 80} className="car-card" onClick={() => onOpenCar(car)} style={{background: '#111', borderRadius: '8px', overflow: 'hidden', border: '1px solid #222', cursor: 'pointer'}}>
                <div style={{height: '180px', position: 'relative', borderBottom: '3px solid #e31937', overflow: 'hidden'}}>
                  <img src={car.img} alt={car.model} className="car-img" style={{width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s'}} />
                  <span style={tagStyle}>{car.tag}</span>
                </div>
                <div style={{padding: '24px'}}>
                  <h3 style={{fontSize: '20px', fontWeight: '900', marginBottom: '8px'}}>Tesla {car.model}</h3>
                  <p style={{color: '#e31937', fontSize: '22px', fontWeight: '900', marginBottom: '16px'}}>{car.price}</p>
                  <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                    <div style={{textAlign: 'center'}}>
                      <p style={specLabel}>RANGE</p>
                      <p style={specVal}>{car.range}</p>
                    </div>
                    <div style={{textAlign: 'center'}}>
                      <p style={specLabel}>0-60 MPH</p>
                      <p style={specVal}>{car.speed}</p>
                    </div>
                  </div>
                  <button style={{width: '100%', padding: '12px', background: '#e31937', color: 'white', border: 'none', borderRadius: '4px', fontWeight: '800', fontSize: '13px', cursor: 'pointer', letterSpacing: '1px'}}>VIEW DETAILS →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Us - light section */}
      <div style={{background: 'linear-gradient(135deg, #f8f8f8, #ededed)', padding: '100px 40px'}}>
        <div style={{maxWidth: '1000px', margin: '0 auto', textAlign: 'center'}}>
          <p data-aos="fade-up" style={{...eyebrow, color: '#e31937'}}>WHY CHOOSE US</p>
          <h2 data-aos="fade-up" style={{fontSize: '42px', fontWeight: '900', marginBottom: '48px', color: '#111'}}>The Tesla Broker <span style={{color: '#e31937'}}>Advantage</span></h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px'}}>
            {[
              {icon: '🏆', title: 'Best Prices', text: 'We negotiate the best deals so you save thousands on your dream Tesla.'},
              {icon: '🚀', title: 'Fast Delivery', text: 'Get your Tesla delivered to your doorstep quickly and hassle-free.'},
              {icon: '🛡️', title: 'Trusted Service', text: '500+ happy customers and a 100% satisfaction guarantee on every sale.'},
            ].map((item, i) => (
              <div key={item.title} data-aos="fade-up" data-aos-delay={i * 100} style={{background: 'white', borderRadius: '8px', padding: '40px 28px', boxShadow: '0 8px 30px rgba(0,0,0,0.06)'}}>
                <div style={{fontSize: '44px', marginBottom: '16px'}}>{item.icon}</div>
                <h3 style={{fontSize: '20px', fontWeight: '900', color: '#111', marginBottom: '12px'}}>{item.title}</h3>
                <p style={{color: '#777', fontSize: '14px', lineHeight: '1.7'}}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div id="contact" style={{padding: '100px 40px', background: '#000', textAlign: 'center'}}>
        <ContactForm />
      </div>

      <footer style={{background: '#0a0a0a', padding: '24px 40px', textAlign: 'center', borderTop: '1px solid #222'}}>
        <p style={{color: '#555', fontSize: '13px', margin: 0}}>© 2026 <span style={{color: '#e31937'}}>Tesla Broker</span> — Premium Tesla Dealership</p>
      </footer>

      <ChatWidget />
    </div>
  );
}

function ContactForm({ presetModel }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState(presetModel || '');
  const [sent, setSent] = useState(false);

  function submit() {
    if (!name || !email) { alert('Please enter your name and email!'); return; }
    saveEnquiry({ name, email, model: model || 'General Enquiry' });
    setSent(true);
    setName(''); setEmail('');
  }

  if (sent) {
    return (
      <div style={{maxWidth: '600px', margin: '0 auto', background: '#0a0a0a', border: '1px solid #27ae60', borderRadius: '8px', padding: '48px'}}>
        <div style={{fontSize: '52px', marginBottom: '16px'}}>✅</div>
        <h2 style={{fontSize: '28px', fontWeight: '900', marginBottom: '12px', color: 'white'}}>Enquiry Sent!</h2>
        <p style={{color: '#888', fontSize: '15px', lineHeight: '1.7'}}>Thank you! Our team will reach out to you shortly to arrange your test drive.</p>
        <button onClick={() => setSent(false)} style={{...redBtn, marginTop: '24px', border: 'none', cursor: 'pointer'}}>SEND ANOTHER</button>
      </div>
    );
  }

  return (
    <div style={{maxWidth: '600px', margin: '0 auto'}}>
      <p data-aos="fade-up" style={eyebrow}>BOOK A TEST DRIVE</p>
      <h2 data-aos="fade-up" style={{fontSize: '42px', fontWeight: '900', marginBottom: '24px', color: 'white'}}>Get In <span style={{color: '#e31937'}}>Touch</span></h2>
      <p data-aos="fade-up" style={{color: '#888', fontSize: '16px', lineHeight: '1.8', marginBottom: '40px'}}>Ready to experience the future of driving? Contact us and we'll help you find your perfect Tesla.</p>
      <div data-aos="fade-up" style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
        <input type="text" placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
        <input type="email" placeholder="Your Email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
        <select value={model} onChange={e => setModel(e.target.value)} style={inputStyle}>
          <option value="">Select a Model</option>
          {CARS.map(c => <option key={c.id} value={'Model ' + c.model}>Tesla {c.model}</option>)}
        </select>
        <button onClick={submit} style={{padding: '16px', background: '#e31937', color: 'white', border: 'none', borderRadius: '4px', fontWeight: '800', fontSize: '15px', cursor: 'pointer', letterSpacing: '1px'}}>BOOK TEST DRIVE</button>
      </div>
    </div>
  );
}

function CarDetail({ car, onBack }) {
  useEffect(() => { AOS.init({ duration: 800, once: true }); }, []);
  return (
    <div style={{fontFamily: "'Segoe UI', sans-serif", background: '#000', color: 'white', minHeight: '100vh', overflowX: 'hidden'}}>
      <nav style={navStyle}>
        <h1 style={logoStyle}>TESLA <span style={{color: '#e31937'}}>BROKER</span></h1>
        <button onClick={onBack} style={outlineBtn}>← BACK</button>
      </nav>

      <div style={{paddingTop: '80px'}}>
        <div style={{height: '60vh', position: 'relative', overflow: 'hidden'}}>
          <img src={car.img} alt={car.model} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to top, #000, transparent 60%)'}}></div>
          <div style={{position: 'absolute', bottom: '40px', left: '40px'}}>
            <span style={tagStyle}>{car.tag}</span>
            <h1 style={{fontSize: '56px', fontWeight: '900', margin: '12px 0 0'}}>Tesla {car.model}</h1>
            <p style={{color: '#e31937', fontSize: '32px', fontWeight: '900', margin: '8px 0 0'}}>{car.price}</p>
          </div>
        </div>

        <div style={{maxWidth: '900px', margin: '0 auto', padding: '60px 40px'}}>
          <div data-aos="fade-up" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '48px'}}>
            {[{l: 'RANGE', v: car.range}, {l: '0-60 MPH', v: car.speed}, {l: 'TOP SPEED', v: car.top}, {l: 'SEATING', v: car.seats + ' seats'}].map(s => (
              <div key={s.l} style={{background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '24px', textAlign: 'center'}}>
                <p style={{color: '#888', fontSize: '11px', letterSpacing: '1px', margin: '0 0 8px'}}>{s.l}</p>
                <p style={{color: 'white', fontSize: '20px', fontWeight: '900', margin: 0}}>{s.v}</p>
              </div>
            ))}
          </div>

          <div data-aos="fade-up" style={{marginBottom: '48px'}}>
            <h2 style={{fontSize: '28px', fontWeight: '900', marginBottom: '16px'}}>About this <span style={{color: '#e31937'}}>{car.model}</span></h2>
            <p style={{color: '#aaa', fontSize: '16px', lineHeight: '2'}}>{car.desc}</p>
            <p style={{color: '#888', fontSize: '14px', marginTop: '16px'}}>Color: <span style={{color: 'white', fontWeight: '700'}}>{car.color}</span> &nbsp;•&nbsp; Status: <span style={{color: car.status === 'Available' ? '#27ae60' : car.status === 'Reserved' ? '#f39c12' : '#e31937', fontWeight: '700'}}>{car.status}</span></p>
          </div>

          <div data-aos="fade-up" style={{background: '#0a0a0a', border: '1px solid #222', borderRadius: '8px', padding: '40px'}}>
            <h2 style={{fontSize: '24px', fontWeight: '900', marginBottom: '8px', textAlign: 'center'}}>Enquire About This <span style={{color: '#e31937'}}>Model</span></h2>
            <p style={{color: '#888', fontSize: '14px', textAlign: 'center', marginBottom: '32px'}}>Fill the form and we'll get back to you</p>
            <ContactForm presetModel={'Model ' + car.model} />
          </div>
        </div>
      </div>

      <ChatWidget />
    </div>
  );
}

function Login({ onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  function handleLogin() {
    if (email === 'admin@teslabroker.com' && password === 'tesla123') onLogin();
    else setError('Invalid credentials. Please try again!');
  }
  return (
    <div style={{background: 'linear-gradient(135deg, #000, #1a1a1a)', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', fontFamily: "'Segoe UI', sans-serif"}}>
      <div style={{background: '#111', padding: '48px 40px', borderRadius: '8px', width: '100%', maxWidth: '400px', textAlign: 'center', border: '1px solid #222'}}>
        <h1 style={{color: 'white', fontSize: '24px', fontWeight: '900', letterSpacing: '3px', marginBottom: '4px'}}>TESLA <span style={{color: '#e31937'}}>BROKER</span></h1>
        <p style={{color: '#555', fontSize: '12px', letterSpacing: '2px', marginBottom: '40px'}}>DEALER PORTAL</p>
        <input type="text" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} style={{...inputStyle, background: '#1a1a1a', marginBottom: '16px'}} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{...inputStyle, background: '#1a1a1a', marginBottom: '16px'}} />
        {error && <p style={{color: '#e31937', fontSize: '13px', marginBottom: '16px'}}>{error}</p>}
        <button onClick={handleLogin} style={{width: '100%', padding: '16px', background: '#e31937', color: 'white', border: 'none', borderRadius: '4px', fontWeight: '800', fontSize: '15px', cursor: 'pointer', letterSpacing: '2px', marginBottom: '16px'}}>SIGN IN</button>
        <button onClick={onBack} style={{background: 'none', border: 'none', color: '#555', fontSize: '13px', cursor: 'pointer', marginBottom: '16px', display: 'block', width: '100%'}}>← Back to site</button>
        <p style={{color: '#555', fontSize: '12px'}}>Demo: admin@teslabroker.com / tesla123</p>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('inventory');
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    setEnquiries(JSON.parse(localStorage.getItem('enquiries')) || []);
  }, []);

  return (
    <div style={{fontFamily: "'Segoe UI', sans-serif", background: '#0a0a0a', minHeight: '100vh', color: 'white'}}>
      <nav style={{background: '#111', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #222'}}>
        <h1 style={{...logoStyle, fontSize: '18px'}}>TESLA <span style={{color: '#e31937'}}>BROKER</span></h1>
        <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
          <span style={{color: '#888', fontSize: '14px'}}>Welcome, Admin 👋</span>
          <button onClick={onLogout} style={{background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px'}}>Logout</button>
        </div>
      </nav>

      <div style={{padding: '32px', maxWidth: '1100px', margin: '0 auto'}}>
        <div className="dash-stats" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px'}}>
          {[
            {label: 'Total Inventory', value: CARS.length, icon: '🚗', color: '#e31937'},
            {label: 'Available', value: CARS.filter(c => c.status === 'Available').length, icon: '✅', color: '#27ae60'},
            {label: 'Reserved', value: CARS.filter(c => c.status === 'Reserved').length, icon: '🔒', color: '#f39c12'},
            {label: 'Enquiries', value: enquiries.length, icon: '📩', color: '#2e86c1'},
          ].map(stat => (
            <div key={stat.label} style={{background: '#111', borderRadius: '8px', padding: '24px', border: '1px solid #222', display: 'flex', alignItems: 'center', gap: '16px'}}>
              <div style={{fontSize: '32px'}}>{stat.icon}</div>
              <div>
                <p style={{color: '#888', fontSize: '12px', margin: '0 0 4px', letterSpacing: '1px'}}>{stat.label}</p>
                <h3 style={{color: stat.color, fontSize: '28px', fontWeight: '900', margin: 0}}>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <div style={{display: 'flex', gap: '4px', marginBottom: '24px', background: '#111', padding: '4px', borderRadius: '8px', width: 'fit-content'}}>
          {['inventory', 'enquiries'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{padding: '10px 24px', background: activeTab === tab ? '#e31937' : 'transparent', color: activeTab === tab ? 'white' : '#888', border: 'none', borderRadius: '6px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', letterSpacing: '1px', textTransform: 'uppercase'}}>{tab}</button>
          ))}
        </div>

        {activeTab === 'inventory' && (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px'}}>
            {CARS.map(car => (
              <div key={car.id} style={{background: '#111', borderRadius: '8px', overflow: 'hidden', border: '1px solid #222'}}>
                <div style={{height: '140px', borderBottom: '2px solid #e31937', overflow: 'hidden'}}>
                  <img src={car.img} alt={car.model} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
                <div style={{padding: '20px'}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
                    <h3 style={{fontSize: '16px', fontWeight: '900', margin: 0}}>Tesla {car.model}</h3>
                    <span style={{background: car.status === 'Available' ? '#27ae60' : car.status === 'Reserved' ? '#f39c12' : '#e31937', color: 'white', padding: '3px 10px', borderRadius: '2px', fontSize: '10px', fontWeight: '800'}}>{car.status}</span>
                  </div>
                  <p style={{color: '#e31937', fontSize: '18px', fontWeight: '900', margin: '0 0 8px'}}>{car.price}</p>
                  <p style={{color: '#888', fontSize: '13px', margin: 0}}>{car.color}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div style={{background: '#111', borderRadius: '8px', border: '1px solid #222', overflowX: 'auto'}}>
            {enquiries.length === 0 ? (
              <p style={{padding: '40px', textAlign: 'center', color: '#888'}}>No enquiries yet. Submit one from the site to see it appear here!</p>
            ) : (
              <table style={{width: '100%', borderCollapse: 'collapse', minWidth: '500px'}}>
                <thead>
                  <tr style={{background: '#1a1a1a', borderBottom: '1px solid #333'}}>
                    <th style={thStyle}>CUSTOMER</th>
                    <th style={thStyle}>EMAIL</th>
                    <th style={thStyle}>MODEL</th>
                    <th style={thStyle}>DATE</th>
                    <th style={thStyle}>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((e, i) => (
                    <tr key={i} style={{borderBottom: '1px solid #1a1a1a'}}>
                      <td style={tdStyle}>{e.name}</td>
                      <td style={{...tdStyle, color: '#888'}}>{e.email}</td>
                      <td style={{...tdStyle, color: '#888'}}>{e.model}</td>
                      <td style={{...tdStyle, color: '#888'}}>{e.date}</td>
                      <td style={{padding: '16px 20px'}}>
                        <span style={{background: '#e31937', color: 'white', padding: '4px 12px', borderRadius: '2px', fontSize: '11px', fontWeight: '800'}}>{e.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const navStyle = {display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', position: 'fixed', width: '100%', top: 0, zIndex: 100, boxSizing: 'border-box', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)'};
const logoStyle = {color: 'white', fontSize: '22px', fontWeight: '900', letterSpacing: '3px', margin: 0};
const navLink = {color: '#ccc', textDecoration: 'none', fontSize: '13px', fontWeight: '600', letterSpacing: '1px'};
const loginBtn = {background: '#e31937', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '4px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', letterSpacing: '1px'};
const redBtn = {background: '#e31937', color: 'white', padding: '16px 40px', borderRadius: '4px', textDecoration: 'none', fontWeight: '800', fontSize: '14px', letterSpacing: '1px'};
const outlineBtn = {background: 'transparent', color: 'white', padding: '12px 28px', borderRadius: '4px', fontWeight: '800', fontSize: '13px', letterSpacing: '1px', border: '2px solid white', cursor: 'pointer'};
const eyebrow = {color: '#e31937', fontSize: '12px', fontWeight: '700', letterSpacing: '4px', marginBottom: '8px'};
const tagStyle = {position: 'absolute', top: '12px', right: '12px', background: '#e31937', color: 'white', fontSize: '10px', fontWeight: '800', padding: '4px 8px', borderRadius: '2px', letterSpacing: '1px'};
const specLabel = {color: '#888', fontSize: '11px', letterSpacing: '1px', margin: '0 0 4px'};
const specVal = {color: 'white', fontSize: '13px', fontWeight: '700', margin: 0};
const inputStyle = {padding: '16px', background: '#111', border: '1px solid #333', borderRadius: '4px', color: 'white', fontSize: '15px', outline: 'none', width: '100%', boxSizing: 'border-box'};
const thStyle = {padding: '16px 20px', textAlign: 'left', color: '#888', fontSize: '12px', letterSpacing: '1px', fontWeight: '700'};
const tdStyle = {padding: '16px 20px', fontSize: '14px', fontWeight: '600'};

export default App;