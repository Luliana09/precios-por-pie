import { Bell, AlertTriangle, XCircle } from 'lucide-react'
import './AlertsPanel.css'

export default function AlertsPanel({ alerts }) {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="alerts-panel card">
        <div className="alerts-header">
          <Bell size={24} />
          <h2>Alertas de Stock</h2>
        </div>
        <p className="no-alerts">No hay alertas de stock en este momento</p>
      </div>
    )
  }

  return (
    <div className="alerts-panel card">
      <div className="alerts-header">
        <Bell size={24} />
        <h2>Alertas de Stock ({alerts.length})</h2>
      </div>

      <div className="alerts-list">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`alert-item ${alert.prioridad === 'alta' ? 'alert-high' : 'alert-medium'}`}
          >
            <div className="alert-icon">
              {alert.prioridad === 'alta' ? <XCircle size={20} /> : <AlertTriangle size={20} />}
            </div>
            <div className="alert-content">
              <div className="alert-category">{alert.categoria}</div>
              <div className="alert-message">{alert.mensaje}</div>
            </div>
            <div className="alert-stock">{alert.cantidadOriginal}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
