import './InventoryTable.css'

export default function InventoryTable({ inventory }) {
  const getStatusBadge = (estado) => {
    const badges = {
      'sin-stock': { text: 'Sin Stock', className: 'badge-danger' },
      'stock-bajo': { text: 'Stock Bajo', className: 'badge-warning' },
      'stock-normal': { text: 'Stock Normal', className: 'badge-success' }
    }
    return badges[estado] || badges['stock-normal']
  }

  if (inventory.length === 0) {
    return (
      <div className="card">
        <p className="no-results">No se encontraron productos</p>
      </div>
    )
  }

  return (
    <div className="table-container card">
      <h2 className="table-title">Inventario ({inventory.length} productos)</h2>
      <div className="table-wrapper">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Descripción</th>
              <th>Cantidad en Stock</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => {
              const badge = getStatusBadge(item.estado)
              return (
                <tr key={item.id} className={`row-${item.estado}`}>
                  <td className="category-cell">{item.categoria}</td>
                  <td className="description-cell">{item.descripcion}</td>
                  <td className="stock-cell">{item.cantidadOriginal}</td>
                  <td className="status-cell">
                    <span className={`badge ${badge.className}`}>
                      {badge.text}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
