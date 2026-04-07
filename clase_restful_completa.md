# 🌐 Clase: Diseño de APIs RESTful + Implementación

## 🧠 Introducción

REST (Representational State Transfer) es un estilo arquitectónico definido por Roy Fielding.
Permite diseñar APIs escalables, simples y mantenibles usando HTTP.

---

## 🧩 Conceptos clave

### 🔹 Recurso
Entidad del sistema:
- /usuarios
- /productos

### 🔹 Representación
Los datos se envían en JSON:

```json
{
  "id": 1,
  "nombre": "Producto"
}
```

### 🔹 Stateless
Cada request es independiente.

---

## 🔥 Buenas prácticas

### Versionamiento
```
/api/v1/productos
```

### Verbos HTTP

| Método | Acción |
|--------|--------|
| GET | Leer |
| POST | Crear |
| PUT | Actualizar |
| DELETE | Eliminar |

---

## 💻 Implementación básica

```js
app.get('/api/v1/productos', (req, res) => {
  res.json({ status: "success", data: productos });
});
```

---

## 🔎 Filtrado por precio

### URL
```
GET /api/v1/productos?minPrecio=100&maxPrecio=500
```

### Código

```js
app.get('/api/v1/productos', (req, res) => {
  let resultado = [...productos];

  const { minPrecio, maxPrecio } = req.query;

  if (minPrecio) {
    resultado = resultado.filter(p => p.precio >= Number(minPrecio));
  }

  if (maxPrecio) {
    resultado = resultado.filter(p => p.precio <= Number(maxPrecio));
  }

  res.json({ status: "success", data: resultado });
});
```

---

## 📄 Paginación

### URL
```
GET /api/v1/productos?pagina=2&limite=5
```

### Código

```js
app.get('/api/v1/productos', (req, res) => {
  const { pagina = 1, limite = 5 } = req.query;

  const page = Number(pagina);
  const limit = Number(limite);

  const inicio = (page - 1) * limit;
  const fin = inicio + limit;

  const datos = productos.slice(inicio, fin);

  res.json({
    status: "success",
    pagination: {
      total: productos.length,
      pagina: page,
      limite: limit,
      totalPaginas: Math.ceil(productos.length / limit)
    },
    data: datos
  });
});
```

---

## 🔗 HATEOAS

### 🧠 ¿Qué es?

HATEOAS (Hypermedia As The Engine Of Application State) es un principio de REST que indica que
una API no solo debe devolver datos, sino también enlaces que indiquen qué acciones se pueden realizar.

👉 En palabras simples:
La API “guía” al cliente mostrando qué hacer después.

---

### Ejemplo

```json
{
  "id": 1,
  "nombre": "Laptop",
  "_links": {
    "self": { "href": "/api/v1/productos/1", "method": "GET" },
    "delete": { "href": "/api/v1/productos/1", "method": "DELETE" }
  }
}
```

---

## 🧪 Actividades

### Parte 1
Transformar rutas a REST:
```js

/obtenerUsuarios
app.get('/api/v1/usuarios', async (req, res) => {
    res.json({
      status:'success'
      data: usuarios,
      //HATEOAS
      links: {
      self: '/api/v1/usuarios',
      crear: '/api/v1/usuarios'
    }
    });
});

/crearUsuario
app.post('/api/v1/usuarios', async (req, res) =>{

  res.status(200).json({
    mensaje: 'Usuario creado',
    status: 'success',
    usuario: usuario,
    link:[
      self: `/api/v1/usuarios/${usuario.id}`,
      crear:'/api/v1/usuarios'
    ]

  });


})






```

---

### Parte 2
Crear API con:
- GET
- POST
- PUT
- DELETE

---

### Parte 3 (PRO)
Agregar:
- filtros
- paginación
- estructura estándar
- HATEOAS

---

## 🚀 Cierre

REST es una forma de pensar APIs:
- orientada a recursos
- basada en HTTP
- escalable
- Agregar dentro de la URL /api/v1/recurso
- Agregar estos links de HATEOAS
- Opcionalmente agregar Filtros ?nombreFiltro=valorFiltro&nombreFiltroDos=valorDos
---- Junto con lo anterior const {nombreFiltro,nombreFiltroDos} = req.query

- Paginacion: No sobrecargar el servidor conuna respuesta de 400 usuarios
- - productos?pagina=2&limite=10
- - const {pagina, limite} = req.query
- - convertir a Number()
- enviar la segunda pagina con los productos 11 12 13 14 15 16 17 18 19 20

---


Ejercicio : Crear una Infografía sobre Diseño de APIs RESTful
Diseñar una infografía clara, visual y educativa que explique los conceptos clave de una API RESTful, sus reglas y buenas prácticas.
Tu infografía debe estar dividida en 5 secciones principales:

1.-  ¿Qué es una API RESTful?
2.-  Principios de REST (Reglas)
3.- Métodos HTTP (CRUD)
4.- Buenas Prácticas
5.- Códigos de Estado HTTP

Requisitos de Diseño:

Usa colores para diferenciar secciones

Incluye íconos (servidor, base de datos, usuario)

Máximo texto, más visual que teórico

Herramientas sugeridas: Canva, Figma, PowerPoint, Prezi

El ejercicio se presentará al final de la clase 5 minutos como máximo por equipo.