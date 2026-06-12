import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getPlanets } from '../api/swapi.js'
import SearchBar from '../component/SearchBar.jsx'
import DiameterSorting from '../component/DiameterSorting.jsx'
import '../styles/PlanetList.css'

const getPlanetId = (url) => {
  const match = url.match(/\/planets\/(\d+)\/?$/)
  return match ? match[1] : url
}

function PlanetList() {
  const [planets, setPlanets] = useState([])
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [nextPage, setNextPage] = useState(false)
  const [prevPage, setPrevPage] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    setError(null)

    getPlanets(page, searchTerm)
      .then((response) => {
        setPlanets(response.data.results || [])
        setNextPage(Boolean(response.data.next))
        setPrevPage(Boolean(response.data.previous))
      })
      .catch(() => {
        setError('Unable to load planets. Please try again.')
        setPlanets([])
        setNextPage(false)
        setPrevPage(false)
      })
      .finally(() => setLoading(false))
  }, [page, searchTerm])

  const sortedPlanets = useMemo(() => {
    if (!sortOrder) return planets

    return [...planets].sort((planetA, planetB) => {
      const parseDiameter = (value) => {
        const number = Number(value?.replace(/,/g, ''))
        return Number.isFinite(number) ? number : null
      }

      const diameterA = parseDiameter(planetA.diameter)
      const diameterB = parseDiameter(planetB.diameter)

      if (diameterA === null && diameterB === null) {
        return 0
      }
      if (diameterA === null) {
        return 1
      }
      if (diameterB === null) {
        return -1
      }

      return sortOrder === 'asc'
        ? diameterA - diameterB
        : diameterB - diameterA
    })
  }, [planets, sortOrder])

  const handleSearchChange = (value) => {
    setSearchTerm(value)
    setPage(1)
  }

  const handleSearch = async (value) => {
    const query = value.trim()
    setSearchTerm(query)
    setPage(1)

    if (!query) {
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await getPlanets(1, query)
      const results = response.data.results || []
      const exactMatch = results.find(
        (item) => item.name?.toLowerCase() === query.toLowerCase()
      )

      if (exactMatch) {
        const id = getPlanetId(exactMatch.url)
        navigate(`/planets/${id}`)
        return
      }

      setPlanets(results)
      setNextPage(Boolean(response.data.next))
      setPrevPage(Boolean(response.data.previous))

      if (results.length === 0) {
        setError(`No planet found for "${query}". Try another Star Wars planet name.`)
      }
    } catch {
      setError('Unable to search planets. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="planet-list-page">
      <header className="page-header">
        <div className="hero-copy">
          <h1>Star Wars Planet Explorer</h1>
        </div>
        <div className="search-row">
          <SearchBar value={searchTerm} onChange={handleSearchChange} onSearch={handleSearch} />
        </div>
      </header>
      <div className="sort-row">
        <DiameterSorting sortOrder={sortOrder} onChange={setSortOrder} />
      </div>
      {loading && <p>Loading planets…</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && planets.length === 0 && (
        <p>No planets found. Try another search term.</p>
      )}

      <section className="planet-grid">
        {sortedPlanets.map((planet) => {
          const id = getPlanetId(planet.url)
          return (
            <article key={id} className="planet-card">
              <h2>{planet.name}</h2>
              <div className="planet-card-meta">
                <p>
                  <strong>Diameter:</strong> {planet.diameter}
                </p>
                <p>
                  <strong>Terrain:</strong> {planet.terrain}
                </p>
                <p>
                  <strong>Population:</strong> {planet.population}
                </p>
              </div>
              <Link
                to={`/planets/${id}`}
                className="details-link details-button"
                aria-label={`View details for ${planet.name}`}
              >
                View Details
              </Link>
            </article>
          )
        })}
      </section>

    </main>
  )
}

export default PlanetList


