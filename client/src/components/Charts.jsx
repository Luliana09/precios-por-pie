import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import './Charts.css'

const COLORS = [
  '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444',
  '#06b6d4', '#ec4899', '#14b8a6', '#f97316', '#6366f1'
]

export default function Charts({ stats }) {
  if (!stats) return null

  // Datos para gráfico de categorías
  const categoryData = stats.categories.map(cat => ({
    name: cat.categoria,
    productos: cat.totalProductos,
    stock: cat.stockTotal
  }))

  // Datos para top productos
  const topProductsData = stats.topProducts.map(product => ({
    name: product.descripcion.length > 30
      ? product.descripcion.substring(0, 30) + '...'
      : product.descripcion,
    stock: product.cantidadEnStock
  }))

  // Datos para distribución de stock
  const stockDistribution = [
    { name: 'Stock Normal', value: stats.totalProducts - stats.lowStock - stats.outOfStock },
    { name: 'Stock Bajo', value: stats.lowStock },
    { name: 'Sin Stock', value: stats.outOfStock }
  ]

  return (
    <div className="charts-section">
      <div className="charts-grid grid grid-2">
        {/* Gráfico de Productos por Categoría */}
        <div className="chart-card card">
          <h3>Productos por Categoría</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
              />
              <Legend />
              <Bar dataKey="productos" fill="#3b82f6" name="Total Productos" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Distribución de Stock */}
        <div className="chart-card card">
          <h3>Distribución de Stock</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stockDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {stockDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === 0 ? '#10b981' : index === 1 ? '#f59e0b' : '#ef4444'}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top 10 Productos */}
        <div className="chart-card card chart-wide">
          <h3>Top 10 Productos con Mayor Stock</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProductsData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} width={200} />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
              />
              <Bar dataKey="stock" fill="#8b5cf6" name="Cantidad en Stock" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Total por Categoría */}
        <div className="chart-card card chart-wide">
          <h3>Stock Total por Categoría</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9'
                }}
              />
              <Legend />
              <Bar dataKey="stock" fill="#10b981" name="Stock Total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
