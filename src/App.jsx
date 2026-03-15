import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SplitText } from './components/animations/SplitText'
import { AnimatedBackground } from './components/animations/AnimatedBackground'
import { ParticleHero } from './components/animations/SplineHero'
import { PowerMethodPanel } from './components/PowerMethodPanel'
import { NewtonDDPanel } from './components/NewtonDDPanel'
import { RungeKuttaPanel } from './components/RungeKuttaPanel'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('power')

  return (
    <>
      <AnimatedBackground />
      <div className="app-container">
        <header className="hero">
          <ParticleHero />
        </header>

        <main className="main-content">
        <div className="tab-navigation">
          <button 
            className={activeTab === 'power' ? 'active' : ''} 
            onClick={() => setActiveTab('power')}
          >
            Power Method
          </button>
          <button 
            className={activeTab === 'newton' ? 'active' : ''} 
            onClick={() => setActiveTab('newton')}
          >
            Newton DD
          </button>
          <button 
            className={activeTab === 'rk' ? 'active' : ''} 
            onClick={() => setActiveTab('rk')}
          >
            Runge-Kutta
          </button>
        </div>

        <div className="tab-content">
          <AnimatePresence mode="wait">
            {activeTab === 'power' && (
              <motion.div
                key="power"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="panel"
              >
                <h2>Power Method</h2>
                <p className="description">Find dominant eigenvalue and eigenvector.</p>
                <PowerMethodPanel />
              </motion.div>
            )}
            {activeTab === 'newton' && (
              <motion.div
                key="newton"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="panel"
              >
                <h2>Newton Divided Difference</h2>
                <p className="description">Interpolation generator.</p>
                <NewtonDDPanel />
              </motion.div>
            )}
            {activeTab === 'rk' && (
              <motion.div
                key="rk"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="panel"
              >
                <h2>Runge-Kutta 4th Order</h2>
                <p className="description">Numerical solution for ordinary differential equations.</p>
                <RungeKuttaPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="footer">
        <p>Team Members: 711725UAM108, 711725UAM120, 711725UAM123, 711725UAM132, 711725UAM139, 711725UAM144</p>
      </footer>
    </div>
    </>
  )
}

export default App
