import { GameContainer } from './components/GameContainer'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <header className="max-w-4xl mx-auto mb-10 flex flex-col items-center justify-center">
        <div className="relative group">
          <h1 className="text-5xl md:text-6xl font-black text-pokemon-blue tracking-tight mb-2 drop-shadow-[0_2px_2px_rgba(255,203,5,1)]">
            Who's That <span className="text-pokemon-yellow drop-shadow-[0_2px_2px_rgba(59,76,202,1)]">Pokemon!</span>
          </h1>
        </div>
        <p className="text-gray-600 font-medium">Test your knowledge of the Pokemon world</p>
      </header>

      <main className="max-w-4xl mx-auto">
        <GameContainer />
      </main>

      <footer className="max-w-4xl mx-auto mt-16 text-center text-gray-400 text-sm">
        <p>Data provided by <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer" className="underline hover:text-pokemon-blue">PokeAPI</a></p>
      </footer>
    </div>
  )
}

export default App
