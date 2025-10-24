import { useState, useEffect } from 'react'
import axios from 'axios'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import AlertsPanel from './components/AlertsPanel'
import Charts from './components/Charts'
import Controls from './components/Controls'
import InventoryTable from './components/InventoryTable'
import CategoryAnalysis from './components/CategoryAnalysis'
import './App.css'

function App() {
  const [inventory, setInventory] = useState([])
  const [stats, setStats] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filteredInventory, setFilteredInventory] = useState([])

  // Filtros
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [sortOrder, setSortOrder] = useState('alphabetical')
  const [showOnlyLowStock, setShowOnlyLowStock] = useState(false)
  const [showOnlyOutOfStock, setShowOnlyOutOfStock] = useState(false)

  // Cargar datos
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [inventoryRes, statsRes, alertsRes, analysisRes] = await Promise.all([
        axios.get('/api/inventory'),
        axios.get('/api/stats'),
        axios.get('/api/alerts'),
        axios.get('/api/analysis')
      ])

      setInventory(inventoryRes.data)
      setStats(statsRes.data)
      setAlerts(alertsRes.data)
      setAnalysis(analysisRes.data)
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setLoading(false)
    }
  }

  // Aplicar filtros y ordenamiento
  useEffect(() => {
    let result = [...inventory]

    // Filtro de búsqueda
    if (searchTerm) {
      result = result.filter(item =>
        item.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.categoria.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtro de categoría
    if (categoryFilter) {
      result = result.filter(item => item.categoria === categoryFilter)
    }

    // Filtro de stock bajo
    if (showOnlyLowStock) {
      result = result.filter(item => item.estado === 'stock-bajo')
    }

    // Filtro de sin stock
    if (showOnlyOutOfStock) {
      result = result.filter(item => item.estado === 'sin-stock')
    }

    // Ordenamiento
    switch (sortOrder) {
      case 'alphabetical':
        result.sort((a, b) => a.descripcion.localeCompare(b.descripcion))
        break
      case 'stock-asc':
        result.sort((a, b) => a.cantidadEnStock - b.cantidadEnStock)
        break
      case 'stock-desc':
        result.sort((a, b) => b.cantidadEnStock - a.cantidadEnStock)
        break
      case 'category':
        result.sort((a, b) => {
          const catCompare = a.categoria.localeCompare(b.categoria)
          if (catCompare === 0) {
            return a.descripcion.localeCompare(b.descripcion)
          }
          return catCompare
        })
        break
      default:
        break
    }

    setFilteredInventory(result)
  }, [inventory, searchTerm, categoryFilter, sortOrder, showOnlyLowStock, showOnlyOutOfStock])

  // Obtener categorías únicas
  const categories = [...new Set(inventory.map(item => item.categoria))].filter(c => c).sort()

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header onRefresh={loadData} />

      <div className="container">
        <StatsCards stats={stats} />

        <AlertsPanel alerts={alerts} />

        <Charts stats={stats} />

        <Controls
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          showOnlyLowStock={showOnlyLowStock}
          setShowOnlyLowStock={setShowOnlyLowStock}
          showOnlyOutOfStock={showOnlyOutOfStock}
          setShowOnlyOutOfStock={setShowOnlyOutOfStock}
          categories={categories}
        />

        <InventoryTable inventory={filteredInventory} />

        <CategoryAnalysis stats={stats} analysis={analysis} />
      </div>
    </div>
  )
}

export default App
