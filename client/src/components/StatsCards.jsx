import { Package, Layers, AlertTriangle, XCircle } from 'lucide-react'
import './StatsCards.css'

export default function StatsCards({ stats }) {
  if (!stats) return null

  const cards = [
    {
      title: 'Total Productos',
      value: stats.totalProducts,
      icon: Package,
      color: 'primary'
    },
    {
      title: 'Categorías',
      value: stats.totalCategories,
      icon: Layers,
      color: 'secondary'
    },
    {
      title: 'Stock Bajo',
      value: stats.lowStock,
      icon: AlertTriangle,
      color: 'warning'
    },
    {
      title: 'Sin Stock',
      value: stats.outOfStock,
      icon: XCircle,
      color: 'danger'
    }
  ]

  return (
    <div className="stats-grid grid grid-4">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div key={index} className={`stat-card card stat-${card.color}`}>
            <div className="stat-icon">
              <Icon size={28} />
            </div>
            <div className="stat-content">
              <h3>{card.title}</h3>
              <div className="stat-value">{card.value}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
