import { Search } from 'lucide-react'
import './Controls.css'

export default function Controls({
  searchTerm,
  setSearchTerm,
  categoryFilter,
  setCategoryFilter,
  sortOrder,
  setSortOrder,
  showOnlyLowStock,
  setShowOnlyLowStock,
  showOnlyOutOfStock,
  setShowOnlyOutOfStock,
  categories
}) {
  return (
    <div className="controls card">
      <div className="search-box">
        <Search size={20} />
        <input
          type="text"
          placeholder="Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">Todas las Categorías</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="alphabetical">Orden Alfabético</option>
          <option value="stock-asc">Stock (Menor a Mayor)</option>
          <option value="stock-desc">Stock (Mayor a Menor)</option>
          <option value="category">Por Categoría</option>
        </select>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showOnlyLowStock}
            onChange={(e) => setShowOnlyLowStock(e.target.checked)}
          />
          <span>Solo stock bajo</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showOnlyOutOfStock}
            onChange={(e) => setShowOnlyOutOfStock(e.target.checked)}
          />
          <span>Solo sin stock</span>
        </label>
      </div>
    </div>
  )
}
