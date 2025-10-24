import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import csv from 'csv-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Función para parsear cantidad en stock (maneja casos como "1 PAQ", "2 PAQUETES", etc.)
function parseQuantity(quantityStr) {
  if (!quantityStr || quantityStr.trim() === '') return 0;

  const str = String(quantityStr).trim().toUpperCase();

  // Extraer el número de la cadena
  const match = str.match(/(\d+)/);
  if (match) {
    return parseInt(match[1]);
  }

  return 0;
}

// Función para leer y procesar el CSV
function readInventoryData() {
  return new Promise((resolve, reject) => {
    const results = [];
    const csvPath = join(__dirname, '..', 'LIBRO MMWB.csv');

    fs.createReadStream(csvPath, { encoding: 'latin1' })
      .pipe(csv({ separator: ';', headers: ['categoria', 'descripcion', 'cantidadEnStock'] }))
      .on('data', (data) => {
        // Saltar la primera fila si es el encabezado
        if (data.categoria === 'CATEGORIA') return;

        const quantity = parseQuantity(data.cantidadEnStock);

        results.push({
          id: results.length + 1,
          categoria: data.categoria ? data.categoria.trim() : '',
          descripcion: data.descripcion ? data.descripcion.trim() : '',
          cantidadEnStock: quantity,
          cantidadOriginal: data.cantidadEnStock ? data.cantidadEnStock.trim() : '0',
          estado: quantity === 0 ? 'sin-stock' : quantity <= 5 ? 'stock-bajo' : 'stock-normal'
        });
      })
      .on('end', () => {
        resolve(results);
      })
      .on('error', (error) => {
        reject(error);
      });
  });
}

// Ruta para obtener todos los productos
app.get('/api/inventory', async (req, res) => {
  try {
    const data = await readInventoryData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al leer el archivo CSV', details: error.message });
  }
});

// Ruta para obtener estadísticas
app.get('/api/stats', async (req, res) => {
  try {
    const data = await readInventoryData();

    // Calcular estadísticas
    const totalProducts = data.length;
    const categories = [...new Set(data.map(item => item.categoria))].filter(c => c);
    const totalCategories = categories.length;
    const lowStock = data.filter(item => item.estado === 'stock-bajo').length;
    const outOfStock = data.filter(item => item.estado === 'sin-stock').length;

    // Estadísticas por categoría
    const categoryStats = categories.map(cat => {
      const items = data.filter(item => item.categoria === cat);
      const totalStock = items.reduce((sum, item) => sum + item.cantidadEnStock, 0);
      const avgStock = totalStock / items.length;
      const lowStockCount = items.filter(item => item.estado === 'stock-bajo').length;
      const outOfStockCount = items.filter(item => item.estado === 'sin-stock').length;

      return {
        categoria: cat,
        totalProductos: items.length,
        stockTotal: totalStock,
        stockPromedio: Math.round(avgStock * 100) / 100,
        stockBajo: lowStockCount,
        sinStock: outOfStockCount
      };
    });

    // Top productos con mayor stock
    const topProducts = [...data]
      .filter(item => item.cantidadEnStock > 0)
      .sort((a, b) => b.cantidadEnStock - a.cantidadEnStock)
      .slice(0, 10);

    res.json({
      totalProducts,
      totalCategories,
      lowStock,
      outOfStock,
      categories: categoryStats,
      topProducts
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al calcular estadísticas', details: error.message });
  }
});

// Ruta para obtener alertas de stock bajo
app.get('/api/alerts', async (req, res) => {
  try {
    const data = await readInventoryData();

    const alerts = data
      .filter(item => item.estado === 'stock-bajo' || item.estado === 'sin-stock')
      .map(item => ({
        ...item,
        prioridad: item.estado === 'sin-stock' ? 'alta' : 'media',
        mensaje: item.estado === 'sin-stock'
          ? `${item.descripcion} está AGOTADO`
          : `${item.descripcion} tiene solo ${item.cantidadEnStock} unidades en stock`
      }));

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener alertas', details: error.message });
  }
});

// Ruta para análisis avanzado
app.get('/api/analysis', async (req, res) => {
  try {
    const data = await readInventoryData();

    // Análisis de rotación (simulado)
    const categoryRotation = {};
    const categories = [...new Set(data.map(item => item.categoria))].filter(c => c);

    categories.forEach(cat => {
      const items = data.filter(item => item.categoria === cat);
      const totalStock = items.reduce((sum, item) => sum + item.cantidadEnStock, 0);
      const lowStockPercentage = (items.filter(item => item.estado === 'stock-bajo').length / items.length) * 100;
      const outOfStockPercentage = (items.filter(item => item.estado === 'sin-stock').length / items.length) * 100;

      categoryRotation[cat] = {
        stockTotal: totalStock,
        porcentajeBajo: Math.round(lowStockPercentage),
        porcentajeAgotado: Math.round(outOfStockPercentage),
        recomendacion: outOfStockPercentage > 30 ? 'Reabastecer urgente' :
                       lowStockPercentage > 40 ? 'Revisar inventario' : 'Stock adecuado'
      };
    });

    res.json({
      rotacionPorCategoria: categoryRotation,
      valorInventarioTotal: data.reduce((sum, item) => sum + item.cantidadEnStock, 0)
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al realizar análisis', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
