import { TrendingUp, TrendingDown, AlertCircle, CheckCircle } from 'lucide-react'
import './CategoryAnalysis.css'

export default function CategoryAnalysis({ stats, analysis }) {
  if (!stats || !analysis) return null

  const getRecommendationIcon = (recomendacion) => {
    switch (recomendacion) {
      case 'Reabastecer urgente':
        return <AlertCircle size={20} color="#ef4444" />
      case 'Revisar inventario':
        return <TrendingDown size={20} color="#f59e0b" />
      case 'Stock adecuado':
        return <CheckCircle size={20} color="#10b981" />
      default:
        return <TrendingUp size={20} color="#3b82f6" />
    }
  }

  const getRecommendationClass = (recomendacion) => {
    switch (recomendacion) {
      case 'Reabastecer urgente':
        return 'recommendation-urgent'
      case 'Revisar inventario':
        return 'recommendation-review'
      case 'Stock adecuado':
        return 'recommendation-good'
      default:
        return ''
    }
  }

  return (
    <div className="category-analysis">
      <h2>Análisis Detallado por Categoría</h2>

      <div className="analysis-grid grid grid-3">
        {stats.categories.map((cat) => {
          const rotation = analysis.rotacionPorCategoria[cat.categoria]
          return (
            <div key={cat.categoria} className="analysis-card card">
              <h3>{cat.categoria}</h3>

              <div className="analysis-stats">
                <div className="stat-row">
                  <span className="stat-label">Total Productos:</span>
                  <span className="stat-value">{cat.totalProductos}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Stock Total:</span>
                  <span className="stat-value">{cat.stockTotal}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Stock Promedio:</span>
                  <span className="stat-value">{cat.stockPromedio.toFixed(1)}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Stock Bajo:</span>
                  <span className="stat-value warning">{cat.stockBajo}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Sin Stock:</span>
                  <span className="stat-value danger">{cat.sinStock}</span>
                </div>
              </div>

              {rotation && (
                <div className="rotation-info">
                  <div className="percentage-bar">
                    <div className="percentage-label">Nivel de Stock</div>
                    <div className="bar-container">
                      <div
                        className="bar-fill bar-good"
                        style={{
                          width: `${100 - rotation.porcentajeBajo - rotation.porcentajeAgotado}%`
                        }}
                      ></div>
                      <div
                        className="bar-fill bar-warning"
                        style={{ width: `${rotation.porcentajeBajo}%` }}
                      ></div>
                      <div
                        className="bar-fill bar-danger"
                        style={{ width: `${rotation.porcentajeAgotado}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className={`recommendation ${getRecommendationClass(rotation.recomendacion)}`}>
                    {getRecommendationIcon(rotation.recomendacion)}
                    <span>{rotation.recomendacion}</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="summary-card card">
        <h3>Resumen General</h3>
        <div className="summary-stats">
          <div className="summary-stat">
            <div className="summary-label">Valor Total de Inventario (unidades)</div>
            <div className="summary-value">{analysis.valorInventarioTotal}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
