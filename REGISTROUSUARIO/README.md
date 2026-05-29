# REGISTROUSUARIO Spring Boot

Proyecto Spring Boot con una API REST para registrar y consultar usuarios.

La estructura principal del proyecto esta en espanol:

- `controlador`
- `modelo`
- `repositorio`
- `servicio`

## Ejecutar

Desde IntelliJ IDEA:

1. Abre esta carpeta como proyecto: `REGISTROUSUARIO`.
2. Espera a que IntelliJ cargue Maven.
3. Ejecuta la clase `RegistroUsuarioApplication`.

Desde consola, si tienes Maven instalado:

```bash
mvn spring-boot:run
```

## Endpoints

Listar usuarios:

```http
GET http://localhost:8080/api/usuarios
```

Registrar usuario:

```http
POST http://localhost:8080/api/usuarios
Content-Type: application/json

{
  "nombre": "Ana Perez",
  "cedula": "123456",
  "edad": 30,
  "celular": "3001234567",
  "direccion": "Calle 10 #20-30",
  "zona": "Norte",
  "correo": "ana@example.com",
  "condicionMedica": "No",
  "servicio": "Acompanamiento"
}
```

Consultar por cedula:

```http
GET http://localhost:8080/api/usuarios/123456
```

## Postman

Para registrar un usuario en Postman:

1. Metodo: `POST`
2. URL: `http://localhost:8080/api/usuarios`
3. Body: `raw`
4. Tipo: `JSON`
5. Pega este cuerpo:

```json
{
  "nombre": "Ana Perez",
  "cedula": "123456",
  "edad": 30,
  "celular": "3001234567",
  "direccion": "Calle 10 #20-30",
  "zona": "Norte",
  "correo": "ana@example.com",
  "condicionMedica": "No",
  "servicio": "Acompanamiento"
}
```
