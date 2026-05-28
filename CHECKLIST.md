# ✅ CHECKLIST DE INICIO - REDSAS Frontend

## 📋 Antes de Empezar

### Requisitos del Sistema
- [ ] Node.js instalado (v14+)
- [ ] npm o yarn
- [ ] Backend Java (REGISTROUSUARIO) disponible
- [ ] Puerto 5173 disponible (frontend)
- [ ] Puerto 8080 disponible (backend)

---

## 🚀 PASO 1: Preparar el Backend

### ✅ Backend Java
```bash
# Terminal 1:
cd REGISTROUSUARIO
mvn spring-boot:run
```

**Verificar que esté corriendo:**
- [ ] Abre http://localhost:8080/api/usuarios en navegador
- [ ] Debería retornar un JSON (vacío o con usuarios)
- [ ] Verifica que no haya errores en la terminal

---

## 🎯 PASO 2: Iniciar el Frontend

### ✅ Frontend React
```bash
# Terminal 2:
cd usuario
npm run dev
```

**Verificar que esté corriendo:**
- [ ] El terminal muestra "Local: http://localhost:5173"
- [ ] Abre http://localhost:5173 en tu navegador
- [ ] Deberías ver la interfaz REDSAS

---

## 📊 PASO 3: Verificar Funcionamiento

### ✅ Dashboard
- [ ] Ve al dashboard
- [ ] Verifica que carguen las estadísticas
- [ ] Deberían mostrar 0 usuarios si está vacío

### ✅ Registro de Usuario
- [ ] Haz clic en "➕ Registrar Usuario"
- [ ] Completa todos los campos
- [ ] Haz clic en "Registrar Usuario"
- [ ] Deberías ver "✅ Usuario registrado exitosamente"

### ✅ Lista de Usuarios
- [ ] Haz clic en "👥 Usuarios"
- [ ] Verifica que aparece el usuario registrado
- [ ] Intenta buscar (busca campo)
- [ ] Verifica que los filtros funcionan

### ✅ Gráficos
- [ ] Haz clic en "📊 Gráficos" (nota: en la navegación está llamado como "📈 Estadísticas" en algunos casos)
- [ ] Verifica que se muestren los gráficos
- [ ] Deberías ver al menos un servicio en los gráficos

### ✅ Estadísticas
- [ ] Haz clic en "📈 Estadísticas"
- [ ] Verifica que aparezcan los resúmenes
- [ ] Comprueba que el edad promedio sea correcta

---

## 🔧 PASO 4: Personalización (Opcional)

### ✅ Agregar Servicios
1. [ ] Abre `src/components/RegistroUsuario.jsx`
2. [ ] Encuentra la línea `const servicios = [`
3. [ ] Agrega nuevos servicios
4. [ ] Guarda el archivo (hot reload automático)

### ✅ Cambiar Colores
1. [ ] Abre `src/styles/Header.css`
2. [ ] Cambia el gradiente de `.header`
3. [ ] Ejemplo: `background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);`
4. [ ] Guarda y verifica en navegador

### ✅ Agregar Zonas
1. [ ] Abre `src/components/RegistroUsuario.jsx`
2. [ ] Encuentra `const zonas = [`
3. [ ] Agrega nuevas zonas
4. [ ] Guarda el archivo

---

## 🐛 PASO 5: Troubleshooting

### ❌ Error: "No se puede conectar con el servidor"

**Solución:**
- [ ] Verifica que backend está en http://localhost:8080
- [ ] En terminal del backend, busca "Tomcat started"
- [ ] Abre http://localhost:8080 en navegador
- [ ] Si no funciona, reinicia backend

### ❌ Los usuarios no se guardan

**Solución:**
- [ ] Verifica que el backend esté corriendo
- [ ] Abre DevTools (F12) → Network
- [ ] Haz clic en "Registrar Usuario"
- [ ] Busca la petición POST a `/api/usuarios`
- [ ] Verifica el código de respuesta (200 es OK)

### ❌ Los estilos no se ven

**Solución:**
- [ ] Recarga forzada: Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)
- [ ] Limpia caché: DevTools → Application → Clear storage
- [ ] Reinicia servidor: Ctrl+C y `npm run dev` de nuevo

### ❌ El frontend no carga

**Solución:**
- [ ] Verifica que está en http://localhost:5173
- [ ] En terminal deberías ver "Local: http://localhost:5173"
- [ ] Si no, reinicia: Ctrl+C y `npm run dev`
- [ ] Verifica que puerto 5173 no esté en uso

---

## 📈 PASO 6: Testing Inicial

### ✅ Registra 5 Usuarios de Prueba

```json
// Usuario 1
{
  "nombre": "Juan Pérez",
  "cedula": "123456789",
  "edad": 45,
  "celular": "3001234567",
  "zona": "Norte",
  "correo": "juan@example.com",
  "condicionMedica": "Diabetes",
  "servicio": "Consulta Médica"
}

// Usuario 2
{
  "nombre": "María García",
  "cedula": "987654321",
  "edad": 32,
  "celular": "3009876543",
  "zona": "Sur",
  "correo": "maria@example.com",
  "condicionMedica": "No",
  "servicio": "Acompañamiento"
}

// Usuario 3
{
  "nombre": "Carlos López",
  "cedula": "555555555",
  "edad": 58,
  "celular": "3005555555",
  "zona": "Centro",
  "correo": "carlos@example.com",
  "condicionMedica": "Hipertensión",
  "servicio": "Terapia Psicológica"
}

// Usuario 4
{
  "nombre": "Ana Martínez",
  "cedula": "777777777",
  "edad": 28,
  "celular": "3007777777",
  "zona": "Este",
  "correo": "ana@example.com",
  "condicionMedica": "No",
  "servicio": "Rehabilitación"
}

// Usuario 5
{
  "nombre": "Pedro Ruiz",
  "cedula": "999999999",
  "edad": 65,
  "celular": "3009999999",
  "zona": "Oeste",
  "correo": "pedro@example.com",
  "condicionMedica": "Artritis",
  "servicio": "Cuidado en Hogar"
}
```

**Después de registrar 5 usuarios:**
- [ ] Dashboard muestra 5 usuarios totales
- [ ] Gráficos muestran distribución
- [ ] Lista muestra los 5 usuarios
- [ ] Búsqueda funciona
- [ ] Edad promedio es correcta

---

## 📚 PASO 7: Revisar Documentación

### ✅ Lee las Guías (En este orden)
1. [ ] `GUIA_RAPIDA.md` - Inicio rápido (5 min)
2. [ ] `README_FRONTEND.md` - Características (10 min)
3. [ ] `CONFIGURACION.md` - Config avanzada (15 min)
4. [ ] `RESUMEN_PROYECTO.md` - Técnico (15 min)

---

## 🎓 PASO 8: Aprender los Componentes

### ✅ Entiende cada componente

**Header.jsx**
- [ ] Botones de navegación
- [ ] Se mantiene visible (sticky)
- [ ] Muestra nombre del proyecto

**Dashboard.jsx**
- [ ] Tarjetas de estadísticas
- [ ] Información por servicio
- [ ] Información por zona

**RegistroUsuario.jsx**
- [ ] Formulario con validación
- [ ] Selects para opciones
- [ ] Mensajes de confirmación

**ListaUsuarios.jsx**
- [ ] Tabla con todos los usuarios
- [ ] Búsqueda en tiempo real
- [ ] Información completa

**GraficoServicios.jsx**
- [ ] Gráfico pastel
- [ ] Gráfico barras
- [ ] Gráfico barras horizontal

**Estadisticas.jsx**
- [ ] Resúmenes estadísticos
- [ ] Análisis de datos
- [ ] Insights automáticos

---

## 🚀 PASO 9: Deployment (Opcional)

### ✅ Build para Producción
```bash
npm run build
```

**Verificar:**
- [ ] Build completó sin errores
- [ ] Carpeta `dist/` tiene contenido
- [ ] Archivos CSS y JS están presentes

### ✅ Opciones de Deployment
- [ ] **Vercel:** Más fácil (recomendado)
- [ ] **Netlify:** También fácil
- [ ] **Tu servidor:** Manual

---

## 📞 PASO 10: Soporte y Ayuda

### ✅ Si tienes problemas

**Primero:**
- [ ] Lee `GUIA_RAPIDA.md` sección Troubleshooting
- [ ] Abre DevTools (F12)
- [ ] Revisa la consola para errores

**Después:**
- [ ] Verifica que backend está corriendo
- [ ] Recarga la página (Ctrl+R)
- [ ] Reinicia ambos servidores

**Finalmente:**
- [ ] Revisa logs en terminal
- [ ] Busca errores específicos en documentación
- [ ] Verifica URL del API es correcta

---

## ✨ ¡COMPLETADO!

### 🎉 Si completaste todos los pasos:

✅ Frontend instalado y corriendo
✅ Backend conectado
✅ Usuarios registrados
✅ Gráficos funcionando
✅ Búsqueda operativa
✅ Todo personalizado
✅ Documentación revisada
✅ Ready para producción

---

## 📋 Checklist Final

```
SISTEMA COMPLETO:

[ ] Backend Java corriendo en puerto 8080
[ ] Frontend React corriendo en puerto 5173
[ ] 5+ usuarios registrados
[ ] Dashboard mostrando datos
[ ] Gráficos renderizándose
[ ] Búsqueda funcionando
[ ] Estilos personalizados (opcional)
[ ] Documentación revisada
[ ] Checklist completado ✓
```

---

## 🎯 Próximos Objetivos (Después del Setup)

1. [ ] Explorar código de componentes
2. [ ] Aprender cómo funciona la API
3. [ ] Modificar servicios/zonas disponibles
4. [ ] Cambiar colores de tema
5. [ ] Agregar más funcionalidades
6. [ ] Preparar para producción
7. [ ] Hacer deploy

---

## 📞 Ayuda Rápida

**¿Pregunta?** → Revisa README_FRONTEND.md
**¿Error?** → Revisa GUIA_RAPIDA.md sección Troubleshooting
**¿Configuración?** → Revisa CONFIGURACION.md
**¿Técnico?** → Revisa RESUMEN_PROYECTO.md

---

**Creado:** 2024
**Versión:** 1.0.0
**Estado:** ✅ Listo para Usar

¡Bienvenido a REDSAS! 🚀
