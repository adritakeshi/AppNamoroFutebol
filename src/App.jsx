import React, { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  Users,
  Flame,
  UserRound,
  Search,
  SlidersHorizontal,
  X,
  MessageCircle,
  ShieldCheck,
  Trophy,
  MapPin,
  CheckCircle2,
  SendHorizonal,
} from 'lucide-react'
import { chats, communities, currentUser, profiles } from './data'

const tabs = [
  { id: 'discover', label: 'Descobrir', icon: Flame },
  { id: 'matches', label: 'Matches', icon: Heart },
  { id: 'friends', label: 'Amizades', icon: Users },
  { id: 'profile', label: 'Perfil', icon: UserRound },
]

const teamTheme = {
  Palmeiras: 'linear-gradient(135deg, #166534 0%, #10b981 100%)',
  Flamengo: 'linear-gradient(135deg, #991b1b 0%, #111827 100%)',
  'Atlético-MG': 'linear-gradient(135deg, #18181b 0%, #71717a 100%)',
  Internacional: 'linear-gradient(135deg, #b91c1c 0%, #fb923c 100%)',
  Sport: 'linear-gradient(135deg, #111827 0%, #dc2626 100%)',
  Corinthians: 'linear-gradient(135deg, #111827 0%, #6b7280 100%)',
}

function PhoneShell({ children }) {
  return (
    <div className="phone-shell">
      <div className="phone-notch" />
      {children}
    </div>
  )
}

function Header() {
  return (
    <div className="header-row">
      <div>
        <span className="eyebrow">FutMatch</span>
        <h1>Paixão por futebol, conexão de verdade</h1>
      </div>
      <div className="icon-box">
        <Trophy size={20} />
      </div>
    </div>
  )
}

function PromoCard() {
  return (
    <div className="promo-card">
      <div>
        <strong>Plano de monetização</strong>
        <p>Boost, likes ilimitados, filtro por time e viagens para jogos.</p>
      </div>
      <span className="pill pill-gold">MVP</span>
    </div>
  )
}

function DiscoverTab() {
  const [mode, setMode] = useState('Todos')
  const [radius, setRadius] = useState(20)
  const [search, setSearch] = useState('')
  const [sameTeam, setSameTeam] = useState(false)
  const [liked, setLiked] = useState([])
  const [passed, setPassed] = useState([])
  const [index, setIndex] = useState(0)

  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      const modeOk = mode === 'Todos' ? true : profile.lookingFor === mode
      const radiusOk = profile.distance <= radius
      const teamOk = sameTeam ? profile.team === currentUser.team : true
      const haystack = `${profile.name} ${profile.city} ${profile.team} ${profile.interests.join(' ')}`.toLowerCase()
      const searchOk = search ? haystack.includes(search.toLowerCase()) : true
      return modeOk && radiusOk && teamOk && searchOk
    })
  }, [mode, radius, sameTeam, search])

  const current = filteredProfiles[index] || null

  function swipe(type) {
    if (!current) return
    if (type === 'like') setLiked((prev) => [...prev, current.id])
    if (type === 'pass') setPassed((prev) => [...prev, current.id])
    setIndex((prev) => prev + 1)
  }

  function resetRound() {
    setIndex(0)
    setLiked([])
    setPassed([])
  }

  return (
    <div className="tab-content">
      <section className="panel filter-panel">
        <div className="panel-title-row">
          <div className="icon-tint">
            <SlidersHorizontal size={16} />
          </div>
          <div>
            <h3>Filtros da rodada</h3>
            <p>Ajuste o tipo de conexão que você quer encontrar.</p>
          </div>
        </div>

        <div className="segmented-control">
          {['Todos', 'Namoro', 'Amizade'].map((item) => (
            <button
              key={item}
              className={mode === item ? 'segment active' : 'segment'}
              onClick={() => {
                setMode(item)
                setIndex(0)
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="switch-row">
          <span>Priorizar mesmo time</span>
          <button className={sameTeam ? 'toggle active' : 'toggle'} onClick={() => setSameTeam(!sameTeam)}>
            <span />
          </button>
        </label>

        <div>
          <div className="range-label">
            <span>Raio máximo</span>
            <strong>{radius} km</strong>
          </div>
          <input
            type="range"
            min="1"
            max="50"
            value={radius}
            onChange={(e) => {
              setRadius(Number(e.target.value))
              setIndex(0)
            }}
            className="range-input"
          />
        </div>

        <div className="search-field">
          <Search size={16} />
          <input
            placeholder="Buscar por time, cidade ou interesse"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setIndex(0)
            }}
          />
        </div>
      </section>

      <div className="card-stage">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <article className="match-card">
                <div className="match-media">
                  <img src={current.image} alt={current.name} />
                  <div className="overlay" />
                  <div className="card-badges">
                    <span className="pill pill-white">{current.compatibility}% match</span>
                    <span className="pill pill-green">{current.lookingFor}</span>
                  </div>
                  <div className="card-bottom">
                    <div>
                      <h2>
                        {current.name}, {current.age}
                      </h2>
                      <div className="location-row">
                        <MapPin size={14} />
                        <span>
                          {current.city} • {current.distance} km
                        </span>
                      </div>
                    </div>
                    <span className="team-badge" style={{ background: teamTheme[current.team] }}>
                      {current.team}
                    </span>
                  </div>
                </div>

                <div className="match-body">
                  <p className="bio">{current.bio}</p>
                  <div className="tag-row">
                    {current.interests.map((interest) => (
                      <span className="tag" key={interest}>
                        {interest}
                      </span>
                    ))}
                  </div>

                  <div className="stats-grid">
                    <div>
                      <span>Time</span>
                      <strong>{current.team}</strong>
                    </div>
                    <div>
                      <span>Busca</span>
                      <strong>{current.lookingFor}</strong>
                    </div>
                    <div>
                      <span>Distância</span>
                      <strong>{current.distance} km</strong>
                    </div>
                  </div>

                  <div className="action-row">
                    <button className="circle-btn soft" onClick={() => swipe('pass')}>
                      <X size={26} />
                    </button>
                    <button className="circle-btn primary" onClick={() => swipe('like')}>
                      <Heart size={30} fill="currentColor" />
                    </button>
                    <button className="circle-btn soft accent">
                      <MessageCircle size={24} />
                    </button>
                  </div>
                </div>
              </article>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="end-state panel">
              <div className="icon-round">
                <Trophy size={28} />
              </div>
              <h3>Você terminou esta rodada</h3>
              <p>
                Curtidas: <strong>{liked.length}</strong> • Passes: <strong>{passed.length}</strong>
              </p>
              <button className="primary-btn" onClick={resetRound}>
                Ver mais perfis
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function MatchesTab() {
  return (
    <div className="tab-content">
      <section className="hero-card">
        <span>Seus destaques</span>
        <h2>Matches com química de arquibancada</h2>
        <p>Perfis com gostos parecidos, time compatível e chance alta de conversa render.</p>
      </section>

      <section className="section-head">
        <h3>Novos matches</h3>
        <button>Ver todos</button>
      </section>

      <div className="stack-list">
        {profiles.slice(0, 3).map((profile) => (
          <article className="list-card" key={profile.id}>
            <img src={profile.image} alt={profile.name} className="avatar-square" />
            <div className="list-main">
              <div className="list-top-row">
                <strong>
                  {profile.name}, {profile.age}
                </strong>
                <span className="pill pill-soft">{profile.compatibility}%</span>
              </div>
              <span className="muted-text">
                {profile.team} • {profile.city}
              </span>
              <p>{profile.bio}</p>
            </div>
            <button className="dark-btn">Chat</button>
          </article>
        ))}
      </div>

      <section className="section-head">
        <h3>Mensagens</h3>
      </section>

      <div className="stack-list">
        {chats.map((chat) => (
          <article className="chat-card" key={chat.id}>
            <img src={chat.image} alt={chat.name} className="avatar-round" />
            <div className="list-main">
              <div className="list-top-row">
                <strong>{chat.name}</strong>
                <span className="muted-text small">{chat.time}</span>
              </div>
              <span className="muted-text">{chat.team}</span>
              <p>{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 ? <span className="unread-chip">{chat.unread}</span> : null}
          </article>
        ))}
      </div>

      <section className="message-composer">
        <input placeholder="Escreva uma mensagem..." />
        <button>
          <SendHorizonal size={16} />
        </button>
      </section>
    </div>
  )
}

function FriendsTab() {
  return (
    <div className="tab-content">
      <section className="section-head">
        <h3>Comunidades</h3>
        <button>Explorar</button>
      </section>

      <div className="stack-list">
        {communities.map((community) => (
          <article className="list-card" key={community.id}>
            <div className="icon-round small green">
              <Users size={18} />
            </div>
            <div className="list-main">
              <strong>{community.title}</strong>
              <p>{community.members} participantes</p>
            </div>
            <button className="outline-btn">Entrar</button>
          </article>
        ))}
      </div>

      <section className="security-card">
        <ShieldCheck size={30} />
        <h3>Modo seguro de encontro</h3>
        <p>
          Sugestões de locais públicos, verificação de perfil e opção de compartilhar seu jogo/encontro com amigos.
        </p>
      </section>
    </div>
  )
}

function ProfileTab() {
  return (
    <div className="tab-content">
      <article className="profile-card">
        <div className="profile-banner" />
        <div className="profile-body">
          <img src={currentUser.image} alt={currentUser.name} className="profile-avatar" />
          <div className="profile-top">
            <div>
              <h2>
                {currentUser.name}, {currentUser.age}
              </h2>
              <p>
                {currentUser.team} • {currentUser.city}
              </p>
            </div>
            <span className="pill dark">{currentUser.plan}</span>
          </div>

          <p className="bio">{currentUser.bio}</p>
          <div className="tag-row">
            {currentUser.interests.map((interest) => (
              <span className="tag light" key={interest}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </article>

      <article className="panel">
        <div className="section-head static">
          <h3>Preferências</h3>
        </div>
        <div className="stats-grid two">
          <div>
            <span>Buscando</span>
            <strong>{currentUser.lookingFor}</strong>
          </div>
          <div>
            <span>Raio</span>
            <strong>20 km</strong>
          </div>
        </div>
        <button className="primary-btn full">Editar perfil</button>
      </article>

      <article className="panel verification-panel">
        <div className="section-head static compact">
          <h3>Confiança e segurança</h3>
        </div>
        <div className="verification-item">
          <CheckCircle2 size={18} />
          <span>Verificação de fotos</span>
        </div>
        <div className="verification-item">
          <CheckCircle2 size={18} />
          <span>Bloqueio e denúncia</span>
        </div>
        <div className="verification-item">
          <CheckCircle2 size={18} />
          <span>Compartilhar encontro</span>
        </div>
      </article>
    </div>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState('discover')

  return (
    <main className="app-bg">
      <PhoneShell>
        <Header />
        <PromoCard />

        {activeTab === 'discover' && <DiscoverTab />}
        {activeTab === 'matches' && <MatchesTab />}
        {activeTab === 'friends' && <FriendsTab />}
        {activeTab === 'profile' && <ProfileTab />}

        <nav className="bottom-nav">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                className={active ? 'nav-item active' : 'nav-item'}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </PhoneShell>
    </main>
  )
}
