import '../styles/SearchBar.css'

function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Search planets..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch && onSearch(value)}
        aria-label="Search planets"
      />
      <button type="button" className="search-button" onClick={() => onSearch && onSearch(value)}>
        Search
      </button>
    </div>
  )
}

export default SearchBar
