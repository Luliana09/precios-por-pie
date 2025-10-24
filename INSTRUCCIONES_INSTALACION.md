# Instrucciones de Instalación - Sistema MMWB

## Instalación Rápida

### 1. Instalar Dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Luego instala las dependencias del cliente:

```bash
cd client
npm install
cd ..
```

### 2. Ejecutar la Aplicación

Para iniciar tanto el servidor como el cliente:

```bash
npm run dev
```

La aplicación estará disponible en:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### 3. Abrir en el Navegador

Abre tu navegador y ve a: **http://localhost:3000**

## Solución Rápida de Problemas

### Si aparece error de puerto ocupado:

**Windows:**
```bash
netstat -ano | findstr :3001
taskkill /PID [número_pid] /F
```

**Mac/Linux:**
```bash
lsof -ti:3001 | xargs kill -9
```

### Si los módulos no se instalan:

```bash
# Limpiar cache
npm cache clean --force

# Reinstalar
rm -rf node_modules
npm install
```

## Verificación de Instalación

1. Después de ejecutar `npm run dev`, deberías ver:
   ```
   🚀 Servidor corriendo en http://localhost:3001
   VITE v5.x.x  ready in xxx ms
   ➜  Local:   http://localhost:3000/
   ```

2. Al abrir http://localhost:3000 verás el dashboard con:
   - Tarjetas de estadísticas
   - Panel de alertas
   - Gráficos interactivos
   - Tabla de inventario

## Próximos Pasos

1. Explora el dashboard
2. Prueba los filtros de búsqueda
3. Cambia el ordenamiento
4. Revisa las alertas de stock bajo
5. Analiza los gráficos por categoría

¿Necesitas ayuda? Consulta el archivo README.md para más detalles.
