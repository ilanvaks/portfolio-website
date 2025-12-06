import { useState, useEffect } from 'react'
import { Github, Linkedin, Mail, Coffee, Code, Palette, Database, Zap, User, Briefcase, MessageSquare } from 'lucide-react'
import './App.css'

function App() {
  const [nameClicks, setNameClicks] = useState(0)
  const [coffeeCount, setCoffeeCount] = useState(0)
  const [konamiIndex, setKonamiIndex] = useState(0)
  const [matrixActive, setMatrixActive] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)

  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

  // Konami code listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        const newIndex = konamiIndex + 1
        setKonamiIndex(newIndex)

        if (newIndex === konamiCode.length) {
          setMatrixActive(true)
          setTimeout(() => setMatrixActive(false), 5000)
          setKonamiIndex(0)
        }
      } else {
        setKonamiIndex(0)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [konamiIndex])

  // Matrix effect
  useEffect(() => {
    if (!matrixActive) return

    const canvas = document.getElementById('matrix-canvas')
    const ctx = canvas.getContext('2d')

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const letters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
    const fontSize = 16
    const columns = canvas.width / fontSize
    const drops = Array(Math.floor(columns)).fill(1)

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = '#0F0'
      ctx.font = fontSize + 'px monospace'

      for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 33)
    return () => clearInterval(interval)
  }, [matrixActive])

  const handleNameClick = () => {
    const newCount = nameClicks + 1
    setNameClicks(newCount)

    if (newCount === 7) {
      setShowSurprise(true)
      setTimeout(() => {
        setShowSurprise(false)
        setNameClicks(0)
      }, 3000)
    }
  }

  const handleCoffeeClick = () => {
    setCoffeeCount(coffeeCount + 1)
  }

  const skills = [
    { name: 'Python', icon: <Code className="w-6 h-6" />, color: '#3776AB' },
    { name: 'PL/SQL & SQL', icon: <Database className="w-6 h-6" />, color: '#F80000' },
    { name: 'PostgreSQL & Oracle', icon: <Database className="w-6 h-6" />, color: '#336791' },
    { name: 'MongoDB', icon: <Database className="w-6 h-6" />, color: '#47A248' },
    { name: 'GCP & AWS', icon: <Zap className="w-6 h-6" />, color: '#4285F4' },
    { name: 'Oracle APEX', icon: <Code className="w-6 h-6" />, color: '#F80000' },
    { name: 'Pandas & NumPy', icon: <Code className="w-6 h-6" />, color: '#150458' },
    { name: 'Workato & API Integration', icon: <Zap className="w-6 h-6" />, color: '#FF6B35' }
  ]

  const projects = [
    {
      title: 'Lace Talk',
      description: 'A React-based web application for sneaker enthusiasts to discuss and share their passion for footwear',
      tags: ['React', 'JavaScript', 'Web App']
    },
    {
      title: 'Lunch Spot',
      description: 'A React Native mobile app helping users discover and share favorite lunch spots in their area',
      tags: ['React Native', 'Mobile', 'JavaScript']
    },
    {
      title: 'Data Pipeline Automation',
      description: 'ETL workflows and operational analytics solutions for enterprise data management',
      tags: ['Python', 'SQL', 'ETL', 'Oracle']
    }
  ]

  return (
    <div className="app">
      {matrixActive && <canvas id="matrix-canvas" className="matrix-canvas" />}

      {showSurprise && (
        <div className="surprise-modal">
          <div className="surprise-content">
            <h2>🎉 You found the secret! 🎉</h2>
            <p>You're persistent, I like that!</p>
          </div>
        </div>
      )}

      <div className="content">
        {/* Header */}
        <header className="header">
          <h1 className="name" onClick={handleNameClick}>
            Ilan Vaks
          </h1>
          <p className="tagline">Data Engineer | Boca Raton, FL</p>
          <div className="social-links">
            <a href="https://github.com/ilanvaks" target="_blank" rel="noopener noreferrer" className="social-link">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/ilanvaks/" target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:ilanvaks@gmail.com" className="social-link">
              <Mail className="w-5 h-5" />
            </a>
            <button onClick={handleCoffeeClick} className="social-link coffee-btn">
              <Coffee className="w-5 h-5" />
              {coffeeCount > 0 && <span className="coffee-count">{coffeeCount}</span>}
            </button>
          </div>
        </header>

        {/* About Section */}
        <section className="section">
          <div className="glass-card">
            <div className="section-header">
              <User className="w-6 h-6" />
              <h2>About Me</h2>
            </div>
            <p className="section-text">
              Data Engineer specializing in building robust data pipelines and ETL workflows that drive
              operational analytics. I work with Python, SQL, and cloud platforms to transform raw data
              into actionable insights. Passionate about automation, API integration, and creating efficient
              data solutions that scale. When I'm not optimizing queries or building pipelines, you'll find
              me developing React applications or exploring new data technologies.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="section">
          <div className="glass-card">
            <div className="section-header">
              <Zap className="w-6 h-6" />
              <h2>Skills</h2>
            </div>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card" style={{ '--skill-color': skill.color }}>
                  {skill.icon}
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section">
          <div className="glass-card">
            <div className="section-header">
              <Briefcase className="w-6 h-6" />
              <h2>Projects</h2>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section">
          <div className="glass-card">
            <div className="section-header">
              <MessageSquare className="w-6 h-6" />
              <h2>Get In Touch</h2>
            </div>
            <p className="section-text">
              I'm always open to new opportunities and collaborations.
              Feel free to reach out if you'd like to work together!
            </p>
            <div className="contact-buttons">
              <a href="mailto:ilanvaks@gmail.com" className="contact-btn">
                <Mail className="w-5 h-5" />
                Email Me
              </a>
              <a href="https://www.linkedin.com/in/ilanvaks/" target="_blank" rel="noopener noreferrer" className="contact-btn">
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>Built with React + Vite | Try the Konami code! ↑↑↓↓←→←→BA</p>
        </footer>
      </div>
    </div>
  )
}

export default App
