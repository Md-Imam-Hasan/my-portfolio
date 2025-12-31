import './App.css'

function App() {
  return (
    <div className="container">
      {/* Header - Name and Bio */}
      <header className="header">
        <h1>Muhammad Imam Hasan</h1>
        <p>
          I'm a Senior Software Engineer at Brain Station-23 specializing in serverless
          architecture and AWS cloud solutions. I build scalable, efficient systems using
          Python, GO, JavaScript, and modern serverless technologies.
        </p>
        <div className="certification">
          <a href="https://www.credly.com/badges/4cde4985-ccce-4b6d-98ba-39ac95b6b87f/public_url" target="_blank" rel="noopener noreferrer">
            AWS Certified Solutions Architect Associate
          </a>
        </div>
      </header>

      {/* Current Focus Section */}
      <section className="section">
        <h2>Now</h2>
        <p>
          Building production-grade serverless applications with AWS Lambda, DynamoDB,
          and API Gateway. Writing about design patterns and security best practices.
        </p>
      </section>

      {/* Two-column grid: Projects + Blog */}
      <div className="grid">
        {/* Building/Projects Column */}
        <div className="grid-column">
          <h2>Building</h2>

          <div className="item">
            <h3>
              <a href="https://github.com/Md-Imam-Hasan" target="_blank" rel="noopener noreferrer">
                Payment Service
              </a>
            </h3>
            <p>Serverless payment processing with Stripe integration, Lambda functions, and DynamoDB.</p>
            <p className="tech-stack">Python, AWS Lambda, DynamoDB, Stripe API</p>
          </div>

          <div className="item">
            <h3>
              <a href="https://github.com/Md-Imam-Hasan" target="_blank" rel="noopener noreferrer">
                Serverless Architecture
              </a>
            </h3>
            <p>Event-driven systems using AWS Step Functions, EventBridge, and AppConfig.</p>
            <p className="tech-stack">AWS, Serverless, Event-Driven Architecture</p>
          </div>

          <div className="item">
            <h3>
              <a href="https://github.com/Md-Imam-Hasan" target="_blank" rel="noopener noreferrer">
                IoT Data Pipeline
              </a>
            </h3>
            <p>Real-time IoT data processing with AWS IoT Core and DocumentDB.</p>
            <p className="tech-stack">AWS IoT Core, DocumentDB, Lambda</p>
          </div>

          <a href="https://github.com/Md-Imam-Hasan" className="view-all" target="_blank" rel="noopener noreferrer">
            View all projects on GitHub →
          </a>
        </div>

        {/* Writing/Blog Column */}
        <div className="grid-column">
          <h2>Writing</h2>

          <div className="item">
            <h3>
              <a
                href="https://www.linkedin.com/pulse/flyweight-pattern-one-idea-two-worlds-frontend-backend-hasan-6nlhc/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Flyweight Pattern — One idea, two worlds
              </a>
            </h3>
            <p>
              Exploring the Flyweight design pattern in both frontend (React) and backend (FastAPI)
              contexts, with practical examples of memory optimization.
            </p>
          </div>

          <div className="item">
            <h3>
              <a
                href="https://imamhasan0007.medium.com/understanding-timing-attacks-the-hidden-security-threat-in-your-code-a0dbdace1aca"
                target="_blank"
                rel="noopener noreferrer"
              >
                Understanding Timing Attacks
              </a>
            </h3>
            <p>
              Deep dive into timing attacks and how subtle timing differences in code
              execution can lead to security vulnerabilities.
            </p>
          </div>

          <a href="https://imamhasan0007.medium.com" className="view-all" target="_blank" rel="noopener noreferrer">
            All writing →
          </a>
        </div>
      </div>

      {/* Footer - Connect */}
      <footer className="footer">
        <h2>Connect</h2>
        <div className="social-links">
          <a href="https://github.com/Md-Imam-Hasan" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/muhammad-imam-hasan/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://imamhasan0007.medium.com" target="_blank" rel="noopener noreferrer">
            Medium
          </a>
          <a href="https://hikmah.net/@imamhasan0007" target="_blank" rel="noopener noreferrer">
            Hikmah
          </a>
          <a href="https://x.com/imamhasan114192" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
