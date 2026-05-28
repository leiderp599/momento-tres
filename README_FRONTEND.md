# REDSAS - Frontend React

Frontend moderno y completo para la **Red de Servicios Asistenciales (REDSAS)**, basado en los proyectos Python y Java proporcionados.

## 🎯 Características

### 📊 Dashboard
- Visualización en tiempo real de estadísticas de usuarios
- Tarjetas informativas con métricas principales
- Desglose de usuarios por servicio, zona y condición médica
- Edad promedio de usuarios registrados

### ➕ Registro de Usuarios
- Formulario completo para registrar nuevos usuarios
- Campos validados incluyendo:
  - Información personal (nombre, cédula, edad, celular)
  - Datos de contacto (dirección, zona, correo)
  - Información médica (condición médica)
  - Servicio requerido
- Integración directa con backend REGISTROUSUARIO

### 👥 Lista de Usuarios
- Visualización completa de todos los usuarios registrados
- Búsqueda en tiempo real por nombre, cédula o correo
- Tabla interactiva con toda la información del usuario
- Contador de usuarios
- Botón de actualización de datos

### 📈 Gráficos y Análisis
- **Gráfico de Pastel**: Distribución de usuarios por servicio
- **Gráfico de Barras**: Usuarios por zona geográfica
- **Gráfico de Barras Horizontal**: Condiciones médicas registradas
- Actualización dinámica de datos

### 📊 Estadísticas Avanzadas
- Análisis detallado de datos de usuarios
- Tarjetas de resumen (edad mín/máx/promedio, condiciones médicas)
- Gráfico de dispersión de edades
- Insights automáticos sobre la data

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js (v14 o superior)
- npm o yarn
- Backend REGISTROUSUARIO ejecutándose en `http://localhost:8080`

### Pasos de Instalación

```bash
# 1. Navegar al directorio del proyecto
cd usuario

# 2. Instalar dependencias (si no está hecho)
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📁 Estructura de Carpetas

```
src/
├── components/           # Componentes React reutilizables
│   ├── Header.jsx       # Navegación principal
│   ├── Dashboard.jsx    # Panel de control
│   ├── RegistroUsuario.jsx  # Formulario de registro
│   ├── ListaUsuarios.jsx    # Tabla de usuarios
│   ├── GraficoServicios.jsx # Gráficos
│   └── Estadisticas.jsx     # Análisis avanzado
│
├── pages/               # Páginas de la aplicación (futuro)
│
├── services/            # Servicios API
│   └── apiService.js   # Cliente HTTP para comunicación con backend
│
├── styles/              # Estilos CSS
│   ├── Header.css
│   ├── Dashboard.css
│   ├── RegistroUsuario.css
│   ├── ListaUsuarios.css
│   ├── GraficoServicios.css
│   └── Estadisticas.css
│
├── App.jsx              # Componente principal
├── App.css              # Estilos de App
├── main.jsx             # Punto de entrada
└── index.css            # Estilos globales
```

## 🔧 Configuración del Backend

### URL de la API
El frontend está configurado para conectarse a:
```
http://localhost:8080/api
```

Si necesitas cambiar esta URL, edita el archivo `src/services/apiService.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### Endpoints Utilizados
- `GET /api/usuarios` - Obtener todos los usuarios
- `POST /api/usuarios` - Registrar nuevo usuario

## 📦 Dependencias Principales

- **React** (v19.2.6): Framework UI
- **axios**: Cliente HTTP
- **recharts**: Librería de gráficos
- **Vite**: Herramienta de compilación

## 🎨 Personalización

### Colores
Los colores principales se pueden cambiar en los archivos CSS:
- Color primario: `#667eea`
- Color secundario: `#764ba2`
- Fondo: `#f5f7fa`

### Servicios Disponibles
Puedes modificar la lista de servicios en `RegistroUsuario.jsx`:
```javascript
const servicios = [
  'Acompañamiento',
  'Consulta Médica',
  'Terapia Psicológica',
  // ... agregar más servicios
];
```

### Zonas de Cobertura
Edita la lista de zonas en `RegistroUsuario.jsx`:
```javascript
const zonas = ['Norte', 'Sur', 'Centro', 'Este', 'Oeste', 'Periférica'];
```

## 🐛 Troubleshooting

### Error: No se puede conectar con el backend
- Verifica que el backend Java esté corriendo en `localhost:8080`
- Revisa la consola del navegador para más detalles
- Asegúrate de que CORS esté habilitado en el backend

### Los datos no se actualizan
- Haz clic en el botón "🔄 Actualizar" en el componente correspondiente
- Recarga la página (`Ctrl+R` o `Cmd+R`)

### Problemas de estilos
- Limpia la caché del navegador
- En Vite, presiona `Ctrl+Shift+R` para recarga forzada

## 📱 Responsive Design

El frontend es completamente responsive y funciona en:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1023px)
- ✅ Mobile (< 768px)

## 🚀 Build para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`.

## 📄 Licencia

Este proyecto es parte del sistema REDSAS (Red de Servicios Asistenciales).

## 👥 Autor

Desarrollado como interfaz frontend para los proyectos:
- **REGISTROUSUARIO**: API REST Java/Spring Boot
- **CODE PY - Examen2**: Sistema de procesamiento y análisis de datos Python

---

**¿Necesitas ayuda?** Revisa los logs de la consola o contacta al equipo de desarrollo.
