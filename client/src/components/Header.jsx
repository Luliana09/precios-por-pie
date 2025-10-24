import { RefreshCw, Package } from 'lucide-react'
import './Header.css'

export default function Header({ onRefresh }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <Package size={32} />
          <h1>Sistema de Gestión de Inventario MMWB</h1>
        </div>
        <button className="btn btn-primary" onClick={onRefresh}>
          <RefreshCw size={18} />
          Actualizar Datos
        </button>
      </div>
    </header>
  )
}
