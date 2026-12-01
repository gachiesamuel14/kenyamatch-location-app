import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'

// Full list of 47 Kenyan counties
const COUNTIES = [
  'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita/Taveta',
  'Garissa', 'Wajir', 'Mandera', 'Marsabit', 'Isiolo', 'Meru',
  'Tharaka-Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua',
  'Nyeri', 'Kirinyaga', "Murang'a", 'Kiambu', 'Turkana', 'West Pokot',
  'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo/Marakwet', 'Nandi',
  'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado', 'Kericho',
  'Bomet', 'Kakamega', 'Vihiga', 'Bungoma', 'Busia', 'Siaya',
  'Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira', 'Nairobi'
]

// Mock Kenyan users with approximate coordinates (lat, lng)
const mockUsers = [
  { id: 1, name: 'Amina', age: 26, county: 'Nairobi', bio: 'Love hiking Ngong Hills and good coffee. Sheng speaker. Looking for genuine connection.', interests: ['hiking', 'music', 'food'], lat: -1.286389, lng: 36.817223, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  { id: 2, name: 'Brian', age: 28, county: 'Mombasa', bio: 'Coastal boy. Beach walks, seafood, and reggae. Open-minded.', interests: ['beach', 'music', 'travel'], lat: -4.043477, lng: 39.668206, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
  { id: 3, name: 'Wanjiku', age: 24, county: 'Kiambu', bio: 'Student mode on. Church on Sundays, fun on Saturdays. Looking for respectful person.', interests: ['church', 'reading', 'cooking'], lat: -1.1714, lng: 36.8356, photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400' },
  { id: 4, name: 'David', age: 30, county: 'Kisumu', bio: 'Lake region. Fishing, football, and local vibes. Professional mode.', interests: ['football', 'fishing', 'business'], lat: -0.0917, lng: 34.7680, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' },
  { id: 5, name: 'Faith', age: 27, county: 'Nakuru', bio: 'Rift Valley girl. Love nature, Rift Valley views, and good conversations.', interests: ['nature', 'photography', 'travel'], lat: -0.3031, lng: 36.0800, photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400' },
  { id: 6, name: 'Kevin', age: 29, county: 'Uasin Gishu', bio: 'Eldoret runner. Athletics, farming, and family values.', interests: ['running', 'farming', 'sports'], lat: 0.5143, lng: 35.2698, photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400' },
  { id: 7, name: 'Grace', age: 25, county: 'Kisii', bio: 'Highlands vibes. Tea, community, and good books.', interests: ['reading', 'tea', 'community'], lat: -0.6817, lng: 34.7680, photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400' },
  { id: 8, name: 'James', age: 32, county: 'Machakos', bio: 'Business minded. Looking for someone who values growth and respect.', interests: ['business', 'fitness', 'travel'], lat: -1.5177, lng: 37.2634, photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400' },
]

function distance(lat1, lon1, lat2, lon2) {
  const R = 6371 // km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">KenyaMatch 🇰🇪</Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/discover">Discover</Link>
        <Link to="/matches">Matches</Link>
        <Link to="/profile">Profile</Link>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <div className="home">
      <h1>Connect with Kenyans Nearby</h1>
      <p className="tagline">Location-based matchmaking. From Nairobi to Mombasa, Kisumu to Eldoret.</p>
      <p>Create your profile, share your location (safely), swipe on nearby people, and start chatting.</p>
      <div className="features">
        <div>📍 County & Distance filters</div>
        <div>💬 Real vibes — Sheng welcome</div>
        <div>🛡️ Safety & Report system</div>
        <div>💳 M-Pesa ready (soon)</div>
      </div>
      <div className="safety">
        Meet in public places. Never share financial details. Report suspicious behaviour immediately.
      </div>
      <Link to="/discover" className="cta">Start Discovering</Link>
    </div>
  )
}

function Discover() {
  const [location, setLocation] = useState(null)
  const [error, setError] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [liked, setLiked] = useState([])
  const [countyFilter, setCountyFilter] = useState('')
  const [maxDistance, setMaxDistance] = useState(500)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setError('Location permission needed for accurate nearby matches. Using Nairobi default.')
      )
    } else {
      setError('Geolocation not supported on this device.')
    }
  }, [])

  const userLat = location?.lat ?? -1.286389
  const userLng = location?.lng ?? 36.817223

  let nearby = mockUsers
    .map(u => ({
      ...u,
      dist: Math.round(distance(userLat, userLng, u.lat, u.lng))
    }))
    .filter(u => u.dist <= maxDistance)
    .filter(u => !countyFilter || u.county === countyFilter)
    .sort((a, b) => a.dist - b.dist)

  const current = nearby[currentIndex]

  const handleLike = () => {
    if (current) setLiked(prev => [...prev, current])
    setCurrentIndex(i => i + 1)
  }
  const handlePass = () => setCurrentIndex(i => i + 1)

  if (!current) {
    return (
      <div className="discover">
        <h2>No more nearby profiles</h2>
        <p>Try expanding distance or changing county filter.</p>
        <button className="cta" style={{ marginTop: '1rem' }} onClick={() => setCurrentIndex(0)}>Reset</button>
      </div>
    )
  }

  return (
    <div className="discover">
      <h2>Discover Nearby</h2>
      {error && <p className="error">{error}</p>}
      {location && <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.75rem' }}>Location detected. Showing people within Kenya.</p>}

      <div className="filters">
        <select value={countyFilter} onChange={e => { setCountyFilter(e.target.value); setCurrentIndex(0) }}>
          <option value="">All counties</option>
          {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={maxDistance} onChange={e => { setMaxDistance(Number(e.target.value)); setCurrentIndex(0) }}>
          <option value={50}>Within 50 km</option>
          <option value={100}>Within 100 km</option>
          <option value={250}>Within 250 km</option>
          <option value={500}>Within 500 km</option>
          <option value={2000}>Anywhere in Kenya</option>
        </select>
      </div>

      <div className="card">
        <img src={current.photo} alt={current.name} />
        <div className="info">
          <h3>{current.name}, {current.age}</h3>
          <p className="location">{current.county} • {current.dist} km away</p>
          <p>{current.bio}</p>
          <div className="interests">
            {current.interests.map(i => <span key={i}>{i}</span>)}
          </div>
        </div>
        <div className="actions">
          <button className="pass" onClick={handlePass}>Pass</button>
          <button className="like" onClick={handleLike}>Like ❤️</button>
        </div>
      </div>

      <div className="safety">
        Always meet in public. Use the report button if anything feels off. Your safety comes first.
      </div>
    </div>
  )
}

function Matches() {
  // In a real app this would come from mutual likes + backend
  const [matches] = useState(mockUsers.slice(0, 3))
  return (
    <div className="matches">
      <h2>Your Matches</h2>
      {matches.length === 0 ? (
        <p>No matches yet. Go discover!</p>
      ) : (
        matches.map(m => (
          <div key={m.id} className="match-item">
            <img src={m.photo} alt={m.name} />
            <div>
              <strong>{m.name}</strong> • {m.county}
              <p style={{ fontSize: '0.9rem', color: '#a1a1aa' }}>Matched! Start chatting.</p>
              <Link to={`/chat/${m.id}`}>Open Chat →</Link>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

function Chat() {
  const { id } = useParams()
  const user = mockUsers.find(u => u.id === Number(id)) || mockUsers[0]
  const [messages, setMessages] = useState([
    { from: 'them', text: `Habari! Saw your profile. You seem cool 😊` },
    { from: 'me', text: 'Poa sana! From which side?' }
  ])
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, { from: 'me', text: input }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'them', text: `${user.county} side. You?` }])
    }, 900)
  }

  return (
    <div className="chat">
      <h2>Chat with {user.name}</h2>
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.from}`}>{m.text}</div>
        ))}
      </div>
      <div className="input-area">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Type a message..."
        />
        <button onClick={send}>Send</button>
      </div>
      <div className="safety" style={{ marginTop: '1rem' }}>
        Never send money or share private financial details. Report & block if needed.
      </div>
    </div>
  )
}

function Profile() {
  const [profile, setProfile] = useState({
    name: '', age: '', county: 'Nairobi', bio: '', interests: ''
  })

  return (
    <div className="profile">
      <h2>Your Profile</h2>
      <form onSubmit={e => { e.preventDefault(); alert('Profile saved (demo mode). Connect Supabase for real persistence.') }}>
        <label>
          Name
          <input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} required />
        </label>
        <label>
          Age
          <input type="number" min="18" max="99" value={profile.age} onChange={e => setProfile({...profile, age: e.target.value})} required />
        </label>
        <label>
          County
          <select value={profile.county} onChange={e => setProfile({...profile, county: e.target.value})}>
            {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Bio
          <textarea
            value={profile.bio}
            onChange={e => setProfile({...profile, bio: e.target.value})}
            placeholder="Tell people about yourself... (Sheng welcome)"
          />
        </label>
        <label>
          Interests (comma separated)
          <input
            value={profile.interests}
            onChange={e => setProfile({...profile, interests: e.target.value})}
            placeholder="music, hiking, church, football..."
          />
        </label>
        <button type="submit">Save Profile</button>
      </form>
      <p className="note">
        Photo uploads, real GPS tracking, authentication, and premium features (M-Pesa) will be added with Supabase. This is the frontend MVP.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/chat/:id" element={<Chat />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <footer>
        <p>KenyaMatch • Location-based dating for Kenya • Stay safe, meet genuine people.</p>
      </footer>
    </Router>
  )
}