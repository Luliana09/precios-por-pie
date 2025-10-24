# Sistema de Gestión de Inventario MMWB

Aplicación web moderna para análisis y gestión de inventario construida con React, Node.js y Express.

## Características

### Funcionalidades Principales

1. **Dashboard Interactivo**
   - Visualización de estadísticas clave en tiempo real
   - Total de productos, categorías, stock bajo y productos agotados
   - Diseño moderno con tarjetas informativas

2. **Sistema de Alertas**
   - Alertas automáticas para productos con stock bajo (≤5 unidades)
   - Notificaciones para productos agotados
   - Clasificación por prioridad (alta/media)

3. **Visualización de Datos con Gráficos**
   - Gráfico de barras: Productos por categoría
   - Gráfico circular: Distribución de stock (Normal/Bajo/Agotado)
   - Top 10 productos con mayor stock
   - Stock total por categoría

4. **Tabla de Inventario Completa**
   - Vista detallada de todos los productos
   - Indicadores visuales de estado (Sin stock/Stock bajo/Stock normal)
   - Ordenamiento alfabético con preservación de categorías

5. **Filtrado y Búsqueda Avanzada**
   - Búsqueda en tiempo real por nombre o categoría
   - Filtro por categoría específica
   - Múltiples opciones de ordenamiento:
     - Alfabético
     - Por stock (ascendente/descendente)
     - Por categoría
   - Filtros rápidos para stock bajo o agotado

6. **Análisis Detallado por Categoría**
   - Estadísticas completas por categoría
   - Stock promedio, total productos, items con stock bajo
   - Barras de progreso visual del nivel de stock
   - Recomendaciones automáticas:
     - "Reabastecer urgente" (>30% productos agotados)
     - "Revisar inventario" (>40% stock bajo)
     - "Stock adecuado"

## Análisis Propuestos Adicionales

### Implementados

1. **Análisis de Rotación de Inventario**
   - Porcentaje de productos con stock bajo por categoría
   - Porcentaje de productos agotados por categoría
   - Recomendaciones automáticas de reabastecimiento

2. **Valor Total de Inventario**
   - Suma total de unidades en stock
   - Útil para proyecciones y análisis de capacidad

3. **Análisis de Distribución**
   - Visualización clara de la salud del inventario
   - Identificación rápida de categorías problemáticas

### Futuras Mejoras Sugeridas

1. **Análisis Predictivo**
   - Proyección de agotamiento basado en tendencias
   - Sugerencias de cantidad a reabastecer

2. **Historial de Movimientos**
   - Registro de cambios en el inventario
   - Análisis de velocidad de rotación

3. **Alertas Personalizables**
   - Configuración de umbrales por categoría
   - Notificaciones por email/SMS

4. **Reportes Exportables**
   - Generación de PDF con análisis completo
   - Exportación a Excel para análisis externo

5. **Dashboard de Tendencias**
   - Gráficos de evolución temporal
   - Comparativas mes a mes

6. **Análisis ABC**
   - Clasificación de productos por importancia
   - Identificación de productos más críticos

7. **Punto de Reorden Inteligente**
   - Cálculo automático del punto de reorden
   - Considerando tiempo de entrega y consumo promedio

## Estructura del Proyecto

```
ANALISI S DE DATOS/
├── server/
│   └── index.js          # Servidor Express con API REST
├── client/
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   │   ├── Header.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── AlertsPanel.jsx
│   │   │   ├── Charts.jsx
│   │   │   ├── Controls.jsx
│   │   │   ├── InventoryTable.jsx
│   │   │   └── CategoryAnalysis.jsx
│   │   ├── App.jsx       # Componente principal
│   │   ├── main.jsx      # Punto de entrada
│   │   └── index.css     # Estilos globales
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── LIBRO MMWB.csv        # Archivo de datos
├── package.json
└── README.md
```

## Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **csv-parser** - Procesamiento de archivos CSV
- **cors** - Manejo de CORS

### Frontend
- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP
- **Recharts** - Gráficos y visualizaciones
- **Lucide React** - Iconos modernos

## Instalación

### Prerequisitos
- Node.js 18+ instalado
- npm o yarn

### Pasos

1. **Instalar dependencias del servidor**
```bash
npm install
```

2. **Instalar dependencias del cliente**
```bash
cd client
npm install
cd ..
```

## Uso

### Modo Desarrollo (Recomendado)

Ejecuta servidor y cliente simultáneamente:

```bash
npm run dev
```

Esto iniciará:
- Servidor backend en `http://localhost:3001`
- Cliente React en `http://localhost:3000`

### Modo Producción

1. **Construir el cliente**
```bash
npm run build
```

2. **Iniciar el servidor**
```bash
npm start
```

## API Endpoints

### `GET /api/inventory`
Retorna todos los productos del inventario con su información completa.

**Respuesta:**
```json
[
  {
    "id": 1,
    "categoria": "SOPAS",
    "descripcion": "SOPA BULDAK CHICA ROSADA",
    "cantidadEnStock": 0,
    "cantidadOriginal": "0",
    "estado": "sin-stock"
  }
]
```

### `GET /api/stats`
Retorna estadísticas generales y por categoría.

**Respuesta:**
```json
{
  "totalProducts": 173,
  "totalCategories": 12,
  "lowStock": 45,
  "outOfStock": 78,
  "categories": [...],
  "topProducts": [...]
}
```

### `GET /api/alerts`
Retorna alertas de productos con stock bajo o agotados.

**Respuesta:**
```json
[
  {
    "id": 1,
    "categoria": "PAPAS",
    "descripcion": "LAYS CENTOLLA",
    "cantidadEnStock": 4,
    "prioridad": "media",
    "mensaje": "LAYS CENTOLLA tiene solo 4 unidades en stock"
  }
]
```

### `GET /api/analysis`
Retorna análisis avanzado del inventario.

**Respuesta:**
```json
{
  "rotacionPorCategoria": {
    "SOPAS": {
      "stockTotal": 350,
      "porcentajeBajo": 20,
      "porcentajeAgotado": 35,
      "recomendacion": "Reabastecer urgente"
    }
  },
  "valorInventarioTotal": 1850
}
```

## Formato del Archivo CSV

El archivo `LIBRO MMWB.csv` debe tener el siguiente formato:

```csv
CATEGORIA;DESCRIPCION;CANTIDAD EN STOCK
SOPAS;SOPA BULDAK CHICA ROSADA;0
GALLETAS;SANDWICH LIMON;33
```

- Separador: punto y coma (;)
- Encoding: Latin1 (para soporte de caracteres especiales)
- La cantidad puede ser numérica o incluir texto (ej: "1 PAQ")

## Características Técnicas

### Manejo de Stock
- **Stock Normal**: Más de 5 unidades
- **Stock Bajo**: 1-5 unidades (alerta amarilla)
- **Sin Stock**: 0 unidades (alerta roja)

### Ordenamiento
- Mantiene la categoría al ordenar alfabéticamente
- Preserva la agrupación por categoría cuando se selecciona

### Responsive Design
- Adaptable a dispositivos móviles
- Tablas con scroll horizontal en pantallas pequeñas
- Grid adaptativo para gráficos y tarjetas

## Personalización

### Cambiar Umbrales de Stock
Edita `server/index.js`:
```javascript
estado: quantity === 0 ? 'sin-stock' : quantity <= 5 ? 'stock-bajo' : 'stock-normal'
// Cambia el 5 por el umbral deseado
```

### Modificar Colores
Edita `client/src/index.css`:
```css
:root {
  --primary-color: #3b82f6;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  /* ... más colores */
}
```

## Solución de Problemas

### El servidor no inicia
- Verifica que el puerto 3001 esté disponible
- Asegúrate de que todas las dependencias estén instaladas

### El cliente no se conecta al servidor
- Revisa que el servidor esté corriendo
- Verifica la configuración del proxy en `vite.config.js`

### Los datos no se cargan
- Confirma que el archivo `LIBRO MMWB.csv` esté en la raíz del proyecto
- Verifica que el formato del CSV sea correcto

## Contribuciones

Para agregar nuevas funcionalidades:

1. Crea endpoints adicionales en `server/index.js`
2. Agrega componentes React en `client/src/components/`
3. Actualiza `App.jsx` para integrar los nuevos componentes

## Licencia

Este proyecto es de uso interno para MMWB.

---

Desarrollado con React, Node.js y mucho café ☕
