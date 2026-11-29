
import './App.css'

function App() {
  return (
    <main className="app">
      <section className="section">
        <div className="container">
          <span className="section-label">
            AI ENGINEERING UNIVERSE / 001
          </span>

          <h1
            style={{
              fontSize: 'clamp(2.75rem, 7vw, 5.5rem)',
              maxWidth: '900px',
              marginTop: '2rem',
              marginBottom: '1.5rem',
            }}
          >
            Building intelligence.
            <br />
            <span className="gradient-text">
              Engineering possibilities.
            </span>
          </h1>

          <p
            style={{
              maxWidth: '620px',
              fontSize: '1.125rem',
              lineHeight: 1.8,
            }}
          >
            An evolving engineering portfolio exploring
            artificial intelligence, machine learning,
            software development and intelligent systems.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: '3rem',
            }}
          >
            <div
              style={{
                padding: '1.25rem',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                minWidth: '180px',
              }}
            >
              <span className="mono section-label">
                DESIGN SYSTEM
              </span>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                Foundation initialized
              </p>
            </div>

            <div
              style={{
                padding: '1.25rem',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                minWidth: '180px',
              }}
            >
              <span className="mono section-label">
                TECHNOLOGY
              </span>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                React + TypeScript
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
