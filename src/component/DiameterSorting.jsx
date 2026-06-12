import '../styles/DiameterSorting.css'

function DiameterSorting({ sortOrder, onChange }) {
  return (
    <div className="diameter-sorting">
      <label htmlFor="diameter-sort">Sort by diameter:</label>
      <select
        id="diameter-sort"
        value={sortOrder}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Default</option>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  )
}

export default DiameterSorting
