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

### Tema 7 · JPA en Spring Boot

Tutorial de 64 pasos repartidos en seis capítulos:

1. El desfase objeto-relacional
2. Comenzando con JPA — configuración, base de datos, conexión, entidades y repositorios
3. Mapeando relaciones (1 de 2) — 1 a 1, 1 a N, borrado de hijos y N a N
4. El lenguaje de consultas JPQL
5. Extendiendo los repositorios con `EntityManager`
6. Mapeando relaciones (2 de 2) — N a N con atributo y fechas

Incluye un IDE simulado al estilo de **Spring Tool Suite** (Package Explorer, editor con
resaltado de sintaxis, consola, Boot Dashboard), un panel de **MySQL** con las tablas
reales del esquema `demospringboot`, narración por voz en español y 58 capturas
extraídas de los apuntes.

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
    ├── content.js      El guion: 64 pasos con explicación y narración
    └── img/            58 capturas de los apuntes
```
