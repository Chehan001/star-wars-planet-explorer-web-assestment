import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPlanetDetails } from '../api/swapi.js'
import '../styles/PlanetDetails.css'


function PlanetDetails() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [planet, setPlanet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return

    setLoading(true)
    setError(null)

    getPlanetDetails(id)
      .then((response) => {
        setPlanet(response.data)
      })
      .catch(() => {
        setError('Could not load planet details. Please try again.')
      })
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return <p>Loading planet details…</p>
  }

  if (error) {
    return (
      <div className="planet-details-page">
        <p className="error-message">{error}</p>
        <button type="button" className="back-button" onClick={() => navigate('/')}>Back</button>
      </div>
    )
  }

  if (!planet) {
    return (
      <div className="planet-details-page">
        <p>Planet not found.</p>
        <button type="button" className="back-button" onClick={() => navigate('/')}>Back</button>
      </div>
    )
  }

  return (
    <main className="planet-details-page">
      <div className="planet-details-shell">
        <header className="planet-details-header">
          <div className="planet-details-title">
            <p className="planet-details-tagline">Star Wars Planet Explorer </p>
            <h1>{planet.name}</h1>
          </div>
          <button type="button" className="back-button" onClick={() => navigate('/')}>Back to all planets</button>
        </header>

        <section className="planet-details-card">
          <div className="planet-details-grid">
            <div className="planet-stat">
              <p>Diameter</p>
              <strong>{planet.diameter}</strong>
            </div>
            <div className="planet-stat">
              <p>Terrain</p>
              <strong>{planet.terrain}</strong>
            </div>
            <div className="planet-stat">
              <p>Climate</p>
              <strong>{planet.climate}</strong>
            </div>
            <div className="planet-stat">
              <p>Population</p>
              <strong>{planet.population}</strong>
            </div>
            <div className="planet-stat">
              <p>Gravity</p>
              <strong>{planet.gravity}</strong>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default PlanetDetails
