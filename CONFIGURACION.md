# ⚙️ Configuración - REDSAS Frontend

## 🔗 Configuración de Conexión con Backend

### Ubicación del Archivo de Configuración
```
src/services/apiService.js
```

### URL Base Actual
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### Cambiar URL del Backend

Si tu backend está en un puerto diferente o máquina diferente:

```javascript
// Para cambiar, edita la línea:
const API_BASE_URL = 'http://tu-servidor:puerto/api';

// Ejemplos:
// Desarrollo local (puerto diferente)
const API_BASE_URL = 'http://localhost:9000/api';

// Servidor remoto
const API_BASE_URL = 'http://192.168.1.100:8080/api';

// Con dominio
const API_BASE_URL = 'http://api.tudominio.com/api';
```

---

## 📝 Variables de Entorno (Futuro)

Para usar variables de entorno, crea un archivo `.env` en la raíz del proyecto:

```bash
# .env
VITE_API_BASE_URL=http://localhost:8080/api
```

Luego usa en `apiService.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
```

---

## 🛡️ CORS Configuration

Si recibes errores de CORS, el backend debe permitir peticiones del frontend.

### Para Spring Boot (Backend Java)

En `RegistroUsuarioApplication.java` o una clase de configuración:

```java
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173", "http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

---

## 🔍 Verificar Conexión

### Test 1: Desde la Terminal
```bash
# Verificar que el backend esté respondiendo
curl http://localhost:8080/api/usuarios

# Debería retornar un JSON (array de usuarios)
```

### Test 2: Desde el Navegador
1. Abre DevTools (F12)
2. Ve a la pestaña "Network"
3. Haz clic en un botón que haga peticiones
4. Deberías ver peticiones a `http://localhost:8080/api/...`

### Test 3: Con Postman/Insomnia

**GET Usuarios:**
```
URL: http://localhost:8080/api/usuarios
Method: GET
```

**Registrar Usuario:**
```
URL: http://localhost:8080/api/usuarios
Method: POST
Content-Type: application/json

Body:
{
  "nombre": "Test Usuario",
  "cedula": "123456",
  "edad": 30,
  "celular": "3001234567",
  "direccion": "Calle 1",
  "zona": "Norte",
  "correo": "test@example.com",
  "condicionMedica": "No",
  "servicio": "Acompañamiento"
}
```

---

## 📊 Servicios/Opciones Configurables

### Servicios (Especialidades)
Edita en `src/components/RegistroUsuario.jsx`:

```javascript
const servicios = [
  'Acompañamiento',
  'Consulta Médica',
  'Terapia Psicológica',
  'Rehabilitación',
  'Cuidado en Hogar',
  'Transporte',
  'Nutrición',
];
```

### Zonas de Cobertura
Edita en `src/components/RegistroUsuario.jsx`:

```javascript
const zonas = ['Norte', 'Sur', 'Centro', 'Este', 'Oeste', 'Periférica'];
```

### Condiciones Médicas
Edita en `src/components/RegistroUsuario.jsx`:

```javascript
const condicionesMedicas = [
  'No',
  'Diabetes',
  'Hipertensión',
  'Enfermedad Cardíaca',
  'Artritis',
  'Asma',
  'Obesidad',
  'Otra',
];
```

---

## 🎨 Personalización de Colores

### Colores Principales
Edita los archivos CSS en `src/styles/`:

```css
/* Color Primario (Azul) */
#667eea

/* Color Secundario (Púrpura) */
#764ba2

/* Color de Fondo */
#f5f7fa

/* Color de Texto */
#333

/* Color de Exito */
#2ecc71

/* Color de Error */
#e74c3c
```

### Ejemplo: Cambiar Gradiente Header

En `src/styles/Header.css`:
```css
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Cambiar a otros colores: */
background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);
```

---

## 🚀 Deployment

### Opción 1: Vercel (Recomendado para Frontend)

```bash
# 1. Instala Vercel CLI
npm i -g vercel

# 2. Desde la carpeta del proyecto
vercel

# Sigue los pasos interactivos
```

### Opción 2: Netlify

```bash
# 1. Build el proyecto
npm run build

# 2. Sube la carpeta 'dist' a Netlify
# (Puedes hacer drag & drop)
```

### Opción 3: Servidor Tradicional

```bash
# 1. Build
npm run build

# 2. Copia el contenido de 'dist/' a tu servidor
# (Apache, Nginx, etc.)

# Ejemplo con Nginx:
# cp -r dist/* /var/www/html/redsas/
```

---

## 🔐 Seguridad

### Mejoras Recomendadas

1. **Autenticación:**
   - Implementar JWT
   - Token refresh
   - Logout funcional

2. **HTTPS:**
   - Usar HTTPS en producción
   - Certificados SSL

3. **Headers de Seguridad:**
   - Content-Security-Policy
   - X-Frame-Options
   - X-Content-Type-Options

4. **Validación:**
   - Validar entrada en backend
   - Sanitizar datos
   - Rate limiting

---

## 📱 Progressive Web App (PWA)

Para convertir a PWA, necesitarías:

1. Manifest.json
2. Service Workers
3. Offline support

Librerías útiles:
- `workbox-webpack-plugin`
- `web-vitals`
- `pwa-assets`

---

## 🧪 Testing

### Instalación de Testing
```bash
npm install --save-dev vitest @testing-library/react
```

### Ejemplo de Test
```javascript
// src/components/__tests__/Header.test.jsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from '../Header';

describe('Header', () => {
  it('renders navigation buttons', () => {
    render(<Header activeTab="dashboard" onTabChange={() => {}} />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });
});
```

---

## 📈 Monitoreo

### Herramientas Recomendadas
- **Sentry:** Error tracking
- **Google Analytics:** Analítica
- **LogRocket:** User session replay
- **New Relic:** Performance monitoring

---

## ⚡ Optimización de Rendimiento

### Code Splitting (Chunks)
```javascript
// En App.jsx, usa React.lazy
const Dashboard = React.lazy(() => import('./components/Dashboard'));

// Con suspense
<Suspense fallback={<div>Cargando...</div>}>
  <Dashboard />
</Suspense>
```

### Lazy Loading de Imágenes
```javascript
<img loading="lazy" src="..." alt="..." />
```

### Memoización
```javascript
import { memo } from 'react';
const Component = memo(({ prop }) => <div>{prop}</div>);
```

---

## 🐛 Debug Mode

Habilitar logs en desarrollo:

```javascript
// src/services/apiService.js
const DEBUG = import.meta.env.DEV;

export const apiClient = axios.create({
  // ...
  interceptors: {
    request: {
      onFulfilled: config => {
        if (DEBUG) console.log('API Request:', config);
        return config;
      }
    },
    response: {
      onFulfilled: response => {
        if (DEBUG) console.log('API Response:', response);
        return response;
      }
    }
  }
});
```

---

## 📚 Recursos Útiles

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)
- [Recharts Documentation](https://recharts.org)

---

## 🎯 Checklist Pre-Producción

- [ ] Backend corriendo y probado
- [ ] Variables de entorno configuradas
- [ ] CORS habilitado
- [ ] Build sin warnings
- [ ] Responsive design probado
- [ ] Formularios validados
- [ ] Errores manejados
- [ ] Documentación actualizada
- [ ] Performance testeado
- [ ] Seguridad verificada

---

¡Configuración completa! 🚀
