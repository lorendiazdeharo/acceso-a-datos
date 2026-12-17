# Acceso a Datos

Materiales de la asignatura **Acceso a Datos**. Cada tema es un tutorial interactivo
que se recorre paso a paso, con el entorno de desarrollo y la base de datos a la vista
al mismo tiempo.

## 🌐 Ver online

**https://lorendiazdeharo.github.io/acceso-a-datos/**

## Temas

| Tema | Título | Enlace |
|------|--------|--------|
| 7 | Mapeo Objeto-Relacional con JPA en Spring Boot | [Abrir](https://lorendiazdeharo.github.io/acceso-a-datos/tema07-jpa/) |
| 8 | Servicios REST con Spring Boot | [Abrir](https://lorendiazdeharo.github.io/acceso-a-datos/tema08-rest/) |

### Tema 7 · JPA en Spring Boot

Tutorial de 70 pasos repartidos en seis capítulos:

1. El desfase objeto-relacional
2. Comenzando con JPA — configuración, base de datos, conexión, entidades y repositorios
3. Mapeando relaciones (1 de 2) — 1 a 1, 1 a N, borrado de hijos y N a N
4. El lenguaje de consultas JPQL
5. Extendiendo los repositorios con `EntityManager`
6. Mapeando relaciones (2 de 2) — N a N con atributo y fechas

Incluye un entorno de desarrollo simulado (Package Explorer navegable, editor con
resaltado de sintaxis, consola y Boot Dashboard), un panel de **MySQL** con las tablas
reales del esquema `demospringboot`, un navegador donde se ve la aplicación en marcha
y 58 capturas extraídas de los apuntes.

**Narración por voz bilingüe:** el texto se lee en español, pero las anotaciones y los
términos técnicos (`@OneToMany`, `hashCode`, `mappedBy`, `LAZY`…) se pronuncian en
inglés con una voz inglesa. Velocidad, tono y voz son configurables.

**Explora por tu cuenta:** cualquier clase o interfaz del Package Explorer se puede
abrir en el editor en cualquier momento, y volver después al paso donde estabas.
El código es el del proyecto real: `demo5` como punto de partida y `demo6` a partir
del momento en que se añade JPA. El Package Explorer va creciendo con la unidad.

**Preguntas de comprensión:** varios pasos plantean una pregunta antes de dar la
respuesta, para que te pares a pensar.

**Mapeo bidireccional:** al pulsar una cabecera de columna en la tabla MySQL, el editor
salta a las líneas de la entidad Java que la mapean; y al revés, pulsando una línea
marcada del editor se ilumina su columna.

#### Atajos

| Tecla | Acción |
|-------|--------|
| `←` `→` | Paso anterior / siguiente |
| `espacio` | Narrar el paso |
| `T` | Abrir el temario |
| `Esc` | Cerrar el visor de capturas |

Los paneles se pueden redimensionar arrastrando los separadores verticales.
El navegador no muestra nada hasta que arrancas la aplicación con el botón ▶
de la barra de herramientas.

### Tema 8 · Servicios REST

Tutorial de 50 pasos repartidos en cinco capítulos:

1. ¿Qué es REST? — los niveles 0 a 3, los verbos HTTP, códigos de estado y tipos MIME
2. Anotaciones de Spring Boot — `@RestController`, `@RequestMapping` y los DTO con Jackson
3. Las operaciones REST — GET, POST, PUT, DELETE y paginación
4. Errores y validación — `@RestControllerAdvice`, `ApiErrorDTO` y Bean Validation
5. HATEOAS — `EntityModel`, `CollectionModel` y `linkTo(methodOn(...))`

**Cliente REST integrado:** el panel derecho es un cliente tipo Postman que funciona de
verdad. Eliges el método, la URL y el cuerpo, pulsas Enviar y obtienes la respuesta JSON
con su código de estado. Las altas, modificaciones y borrados se quedan guardados, así que
puedes crear un cliente y verlo después en el listado. Hay un botón para devolver los datos
a su estado inicial.

Tres modos según el punto del tutorial: **sin anotar** (para ver las referencias circulares),
**nivel 2** (JSON con las colecciones dentro) y **nivel 3** (HATEOAS, con enlaces).

## Entorno de los ejemplos

- **Java 17** · **Spring Boot 3.3**
- **Spring Tool Suite 4** (Eclipse)
- **MySQL 8** · esquema `demospringboot`, usuario `usuariodemo`
- Aplicación en `http://localhost:8888`

## Ejecutar en local

Los tutoriales cargan ficheros `.js` e imágenes, así que **no funcionan abriendo
`index.html` con doble clic** (`file://` bloquea esas cargas). Levanta un servidor:

```bash
python3 -m http.server 8000
# o
npx serve .
```

Y abre `http://localhost:8000`.

## Estructura

```
.
├── index.html          Portada con el índice de temas
└── tema07-jpa/
    ├── index.html      El IDE simulado
    ├── code.js         Código fuente de las clases y estado de la BD
    ├── content.js      El guion: 70 pasos con explicación y narración
    ├── real.js         Código real del proyecto demo5 (clases, DTOs, vistas)
    ├── extra.js        Clases que aparecen a lo largo de la unidad
    └── img/            58 capturas de los apuntes
```
