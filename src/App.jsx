import './App.css'
import { foodTrucks } from './foodTrucks'
import TruckCard from './components/TruckCard'

function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="awning" aria-hidden="true"></div>
        <h1 className="hero-title">Food Truck Favorites</h1>
        <p className="hero-subtitle">
          A curated board of the best street eats rolling through NYC 🚚
        </p>
      </header>

      <main className="board">
        {foodTrucks.map((truck) => (
          <TruckCard
            key={truck.id}
            name={truck.name}
            cuisine={truck.cuisine}
            emoji={truck.emoji}
            description={truck.description}
            location={truck.location}
            rating={truck.rating}
            menuUrl={truck.menuUrl}
          />
        ))}
      </main>

      <footer className="footer">
        <p>Built with React + Vite · {foodTrucks.length} trucks and counting</p>
      </footer>
    </div>
  )
}

export default App
