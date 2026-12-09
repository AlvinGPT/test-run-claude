import { CanvasProvider } from './context/CanvasContext'
import Canvas from './components/Canvas'

function App() {
  return (
    <CanvasProvider>
      <div className="min-h-screen bg-[#090A0F] text-white">
        <header className="p-6 border-b border-white/10">
          <h1 className="font-['Instrument_Serif'] text-4xl">AetherFlow</h1>
        </header>
        <main>
          <Canvas />
        </main>
      </div>
    </CanvasProvider>
  )
}

export default App
