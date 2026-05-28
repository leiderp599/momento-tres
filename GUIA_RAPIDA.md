# 🚀 Guía Rápida - REDSAS Frontend

## Inicio Rápido

### 1. Inicia el Backend Java (REGISTROUSUARIO)
```bash
# En la carpeta REGISTROUSUARIO
mvn spring-boot:run
```
Debe estar ejecutándose en `http://localhost:8080`

### 2. Inicia el Frontend React
```bash
# En la carpeta usuario
npm run dev
```
Accede a `http://localhost:5173`

## 📋 Funcionalidades Disponibles

### 🎯 Dashboard
- Métricas generales de usuarios
- Estadísticas por servicio, zona y condición médica
- Información de edad promedio

### ➕ Registro de Usuario
1. Haz clic en "➕ Registrar Usuario"
2. Completa el formulario con:
   - Nombre, cédula (obligatorios)
   - Edad, celular, dirección
   - Email (obligatorio)
   - Zona de cobertura
   - Condición médica
   - Servicio requerido
3. Haz clic en "Registrar Usuario"

### 👥 Ver Usuarios
1. Ve a "👥 Usuarios"
2. Busca por nombre, cédula o correo
3. Visualiza la tabla completa con todos los datos

### 📈 Gráficos
1. Ve a "📊 Gráficos" para ver:
   - Pastel: Usuarios por servicio
   - Barras: Usuarios por zona
   - Barras Horizontal: Condiciones médicas

### 📊 Estadísticas Avanzadas
1. Ve a "📈 Estadísticas" para análisis detallados
2. Observa rangos de edad, distribuciones, y tendencias

## 🔧 Troubleshooting

### Error "No se puede conectar con el servidor"
```
❌ Solución:
1. Verifica que el backend Java esté ejecutándose
2. Asegúrate de que está en http://localhost:8080
3. Revisa la consola del navegador (F12)
```

### Los datos no se cargan
```
❌ Solución:
1. Haz clic en "🔄 Actualizar"
2. Recarga la página (Ctrl+R)
3. Verifica la consola del navegador
```

### Estilos no se ven correctamente
```
❌ Solución:
1. Limpia la caché (Ctrl+Shift+Delete)
2. Recarga la página forzada (Ctrl+Shift+R)
3. Reinicia el servidor de desarrollo
```

## 📱 Componentes

| Componente | Ubicación | Descripción |
|-----------|-----------|-------------|
| Header | src/components/Header.jsx | Navegación principal |
| Dashboard | src/components/Dashboard.jsx | Panel de control |
| Registro | src/components/RegistroUsuario.jsx | Formulario |
| Lista | src/components/ListaUsuarios.jsx | Tabla de usuarios |
| Gráficos | src/components/GraficoServicios.jsx | Visualizaciones |
| Estadísticas | src/components/Estadisticas.jsx | Análisis avanzado |

## 🎨 Personalización

### Cambiar Servicios
Edita `src/components/RegistroUsuario.jsx`:
```javascript
const servicios = [
  'Acompañamiento',
  'Consulta Médica',
  // Agrega más aquí
];
```

### Cambiar Zonas
Edita `src/components/RegistroUsuario.jsx`:
```javascript
const zonas = ['Norte', 'Sur', 'Centro', 'Este', 'Oeste', 'Periférica'];
```

### Cambiar Colores
Edita los archivos CSS en `src/styles/`:
- Color primario: `#667eea`
- Color secundario: `#764ba2`

## 🔄 Flujo de Datos

```
Usuario en Frontend
        ↓
Completa formulario
        ↓
Envía a Backend (API REST)
        ↓
Backend registra en BD
        ↓
Frontend recibe confirmación
        ↓
Actualiza lista de usuarios
```

## 📊 Integraciones

### Proyectos Relacionados
1. **REGISTROUSUARIO** (Java/Spring Boot)
   - API REST en puerto 8080
   - Gestión de usuarios y servicios

2. **CODE PY** (Python)
   - Generación de datos simulados
   - Análisis y procesamiento

## ✨ Características Principales

- ✅ Registro de usuarios en tiempo real
- ✅ Búsqueda y filtrado
- ✅ Gráficos dinámicos
- ✅ Análisis estadístico
- ✅ Diseño responsive
- ✅ Validación de formularios
- ✅ Manejo de errores
- ✅ Interfaz intuitiva

## 🎯 Próximos Pasos

1. Asegúrate de que el backend esté corriendo
2. Inicia el frontend con `npm run dev`
3. Abre `http://localhost:5173` en tu navegador
4. Comienza a registrar usuarios

---

¡Listo para usar! 🎉
