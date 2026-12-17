/* ===========================================================
   Unidad 8 · Servicios REST — guion
   =========================================================== */

window.CAPS = {
 "nivel0-a":"Nivel 0: comunicación cliente-servidor sin organización",
 "nivel0-b":"El servicio recibe XML o JSON y devuelve una respuesta",
 "nivel0-c":"Nivel 0: el caos, sin recursos ni verbos",
 "nivel0-d":"Esquema de la comunicación HTTP",
 "nivel1":"Nivel 1: declaramos recursos en lugar de métodos sueltos",
 "hateoas-dia":"Nivel 3: el recurso Cliente enlaza con Cuentas y Direcciones",
 "representaciones":"Representaciones: el cliente intercambia JSON o XML con el servidor",
 "json-sin-ciclos":"El JSON con la recomendación y las cuentas, ya sin referencias circulares",
 "deps-demo7":"Dependencias del proyecto demo7",
 "pm-get-lista":"Postman: GET de la lista completa de clientes",
 "pm-get-apellidos":"Postman: GET filtrando por apellidos",
 "pm-get-param":"Postman: el parámetro de consulta apellidos",
 "pm-get-id":"Postman: GET del cliente con id 3",
 "pm-get-404":"Postman: GET de un cliente que no existe",
 "pm-post":"Postman: POST con el cliente nuevo en el cuerpo",
 "pm-put":"Postman: PUT actualizando un cliente",
 "pm-delete":"Postman: DELETE del cliente",
 "pm-page":"Postman: la respuesta paginada",
 "paquete-exception":"El paquete exception junto a model, repository, service y web",
 "pm-error":"Postman: el error 404 con el formato de ApiErrorDTO"
};

/* estados del Package Explorer */
window.TREES = {
 0:["com.example.demo|Demo7Application.java:J",
    "com.example.demo.model.dto|ClienteDTO.java:J|ClienteDireccionDTO.java:J|CuentaDTO.java:J|DireccionDTO.java:J|RecomendacionDTO.java:J",
    "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|DireccionRepository.java:I|RecomendacionRepository.java:I",
    "com.example.demo.repository.entity|Cliente.java:J|ClienteDireccion.java:J|Cuenta.java:J|Direccion.java:J|Recomendacion.java:J",
    "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J",
    "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J"],
 1:["com.example.demo|Demo7Application.java:J",
    "com.example.demo.model.dto|ClienteDTO.java:J|ClienteDireccionDTO.java:J|CuentaDTO.java:J|DireccionDTO.java:J|RecomendacionDTO.java:J",
    "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|DireccionRepository.java:I|RecomendacionRepository.java:I",
    "com.example.demo.repository.entity|Cliente.java:J|ClienteDireccion.java:J|Cuenta.java:J|Direccion.java:J|Recomendacion.java:J",
    "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J",
    "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J",
    "com.example.demo.web.webservice|ClienteRestController.java:J"],
 2:["com.example.demo|Demo7Application.java:J",
    "com.example.demo.exception|ApiErrorDTO.java:J|ConflictException.java:J|GlobalExceptionHandler.java:J|ResourceNotFoundException.java:J",
    "com.example.demo.model.dto|ClienteDTO.java:J|ClienteDireccionDTO.java:J|CuentaDTO.java:J|DireccionDTO.java:J|RecomendacionDTO.java:J",
    "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|DireccionRepository.java:I|RecomendacionRepository.java:I",
    "com.example.demo.repository.entity|Cliente.java:J|ClienteDireccion.java:J|Cuenta.java:J|Direccion.java:J|Recomendacion.java:J",
    "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J",
    "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J",
    "com.example.demo.web.webservice|ClienteRestController.java:J"],
 3:["com.example.demo|Demo7Application.java:J",
    "com.example.demo.exception|ApiErrorDTO.java:J|ConflictException.java:J|GlobalExceptionHandler.java:J|ResourceNotFoundException.java:J",
    "com.example.demo.model.dto|ClienteDTO.java:J|ClienteDireccionDTO.java:J|CuentaDTO.java:J|DireccionDTO.java:J|RecomendacionDTO.java:J",
    "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|DireccionRepository.java:I|RecomendacionRepository.java:I",
    "com.example.demo.repository.entity|Cliente.java:J|ClienteDireccion.java:J|Cuenta.java:J|Direccion.java:J|Recomendacion.java:J",
    "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J",
    "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J",
    "com.example.demo.web.webservice|ClienteRestController.java:J|CuentaRestController.java:J|DireccionRestController.java:J"]
};
window.TPL = {0:["index.html","clientes.html","clienteshow.html","clienteform.html","cuentas.html","direcciones.html"]};
window.TPL[1]=window.TPL[0]; window.TPL[2]=window.TPL[0]; window.TPL[3]=window.TPL[0];

window.UNIT = [

/* =========================================================
   1. ¿QUÉ ES REST?
   ========================================================= */
{ id:"c1", title:"¿Qué es REST?", sections:[

  { id:"s1", title:"El punto de partida", steps:[
    { t:"Una pregunta con muchas respuestas", view:"teoria", tree:0, img:["representaciones"],
      q:{q:"Hasta ahora tu aplicación devolvía páginas HTML con Thymeleaf. ¿Por qué querrías devolver JSON?",
         a:"Porque una página HTML solo la entiende un navegador. Si quieres que tu aplicación la consuman una app de Android, un front de React o el programa de otra empresa, lo que tienes que devolver son datos, no maquetación."},
      n:"Para algunas personas REST es una arquitectura, para otras un patrón de diseño, para otras un A P I. Vamos a quitarnos la duda: REST, Representational State Transfer, es un estilo de arquitectura a la hora de comunicar un cliente con un servidor.",
      h:`<p><b>REST</b> (<i>Representational State Transfer</i>) es un <b>estilo de arquitectura</b> para la
         comunicación entre cliente y servidor. Ni es una librería, ni un framework, ni un producto que se instale.</p>
         <p>Nació por la necesidad de simplificar la creación de servicios web usando <b>HTTP</b> como base: una
         forma ligera y rápida de desarrollar y consumir servicios. Como HTTP se usa prácticamente en todas partes,
         podemos reutilizar ese mecanismo como transporte.</p>
         <p>Dos decisiones de partida:</p>
         <ul>
           <li><b>El protocolo</b>: HTTP, porque es abierto y se accede desde cualquier sitio.</li>
           <li><b>El formato de los mensajes</b>: XML o <b>JSON</b>. Nosotros usaremos JSON.</li>
         </ul>
         <p class="note">Richardson describió cuatro niveles de madurez, del 0 al 3. Vamos a recorrerlos.</p>` },

    { t:"Los cuatro niveles, de un vistazo", view:"teoria", tree:0, nv:-1,
      n:"Antes de entrar en cada uno, quédate con el mapa completo. Son cuatro escalones y cada uno añade una cosa sobre el anterior. No se trata de estar bien o mal, sino de estar más arriba o más abajo. Vamos a subirlos de uno en uno, y durante el resto del tema te iré diciendo en qué escalón estamos.",
      q:{ q:"Si tu servicio ya devuelve JSON por HTTP, ¿en qué nivel dirías que está?",
          a:"Devolver JSON no te da ningún nivel: eso es solo el formato. Lo que te sube de escalón es cómo organizas las URL (nivel 1), qué verbo y qué código de estado usas (nivel 2) y si la respuesta lleva enlaces (nivel 3). Un servicio que mande JSON a /procesarTodo con POST sigue estando en el nivel 0." },
      h:`<p>Leonard Richardson ordenó los servicios web en una escalera de cuatro escalones.
         Se la conoce como el <b>modelo de madurez de Richardson</b>. Cada escalón añade
         <b>una sola idea</b> a lo que ya tenías:</p>
         <div class="escalera">
           <div class="esc n0"><span class="num">0</span>
             <div><b>El pantano del POX</b>
               <em>Un único punto de acceso y un verbo para todo. Las operaciones son nombres inventados.</em>
               <code>POST /servicio → { "op": "dameCliente", "id": 3 }</code></div></div>
           <div class="esc n1"><span class="num">1</span>
             <div><b>Recursos</b> <i>+ URL con significado</i>
               <em>Cada cosa del dominio tiene su dirección. Ya no hay un cajón de sastre.</em>
               <code>POST /clientes/3</code></div></div>
           <div class="esc n2"><span class="num">2</span>
             <div><b>Verbos HTTP</b> <i>+ códigos de estado</i>
               <em>El verbo dice qué quieres hacer y el código de estado dice cómo ha ido.</em>
               <code>GET /clientes/3 → 200 · DELETE /clientes/3 → 404</code></div></div>
           <div class="esc n3"><span class="num">3</span>
             <div><b>HATEOAS</b> <i>+ enlaces</i>
               <em>La respuesta no trae solo datos: trae los enlaces a lo que puedes hacer después.</em>
               <code>{ "id": 3, "_links": { "cuentas": { "href": "..." } } }</code></div></div>
         </div>
         <p class="note">Fíjate en que <b>el nivel 2 es donde trabaja la inmensa mayoría de los
            servicios que vas a encontrarte</b>, y es donde vamos a pasar casi todo el tema. El nivel 3
            es el objetivo, y lo montaremos al final.</p>
         <p>Este es el recorrido que vamos a hacer, y en qué escalón estaremos en cada tramo:</p>
         <table class="t">
           <tr><th>Tramo del tema</th><th>Escalón</th></tr>
           <tr><td>El controlador, el prefijo <code>/ws</code> y las URL de cada recurso</td><td><span class="nvchip n1">Nivel 1</span></td></tr>
           <tr><td>Los cuatro verbos, los DTO con Jackson y la paginación</td><td><span class="nvchip n2">Nivel 2</span></td></tr>
           <tr><td>Los códigos de estado correctos: errores y validación</td><td><span class="nvchip n2">Nivel 2</span></td></tr>
           <tr><td><code>EntityModel</code>, <code>CollectionModel</code> y los enlaces</td><td><span class="nvchip n3">Nivel 3</span></td></tr>
         </table>
         <p class="note">Arriba a la derecha, al lado del nombre de la unidad, verás en todo momento
            el escalón en el que estamos.</p>` },

    { t:"Nivel 0: el caos", view:"teoria", tree:0, img:["nivel0-a","nivel0-b","nivel0-c","nivel0-d"],
      n:"En el nivel cero mandamos a un servicio un mensaje en X M L o en JSON, el servicio lo recibe y nos devuelve una respuesta. Y ya está. No hay ningún tipo de organización: es el caos.",
      h:`<p>Mandamos un mensaje a un punto de acceso, el servicio lo recibe y responde. Funciona, pero:</p>
         <ul>
           <li>No hay <b>recursos</b>: hay un montón de métodos con nombres inventados.</li>
           <li>No hay <b>verbos</b>: todo va por <code>POST</code>, o todo por <code>GET</code>.</li>
           <li>Cada operación es un mundo, y el cliente tiene que conocerlas una a una.</li>
         </ul>
         <p class="warn">Esto es el <b>nivel 0</b>. No tiene ningún tipo de organización: es el caos. Funciona
            mientras lo mantiene la misma persona que lo escribió.</p>` },

    { t:"Nivel 1: recursos", view:"teoria", tree:0, img:["nivel1"],
      q:{q:"¿Qué sería un recurso en la aplicación que venimos arrastrando?",
         a:"Cliente, Cuenta, Dirección y Recomendación. Son los conceptos del negocio, los mismos que ya son entidades en la base de datos. No son recursos cosas como «calcularSaldo» o «listadoFiltrado»: eso son operaciones, no cosas."},
      n:"En el nivel uno, en vez de tener servicios con métodos diversos, declaramos recursos. Un recurso hace referencia a un concepto importante de nuestro negocio: facturas, cursos, compras, clientes.",
      h:`<p>Un <b>recurso</b> es un concepto importante del negocio: facturas, cursos, compras… o, en nuestro caso,
         <b>clientes</b>, <b>cuentas</b> y <b>direcciones</b>.</p>
         <p>Cada recurso tiene asociada una <b>URI</b>, y se accede a él de forma independiente. Eso favorece la
         reutilización y aumenta la flexibilidad.</p>
         <pre class="mini">/clientes        → todas las entidades de tipo Cliente
/clientes/{id}   → un cliente en particular</pre>
         <p class="note">Fíjate en una cosa: las URI se nombran con <b>sustantivos en plural</b>, no con verbos.
            <code>/clientes/3</code>, nunca <code>/obtenerCliente?id=3</code>. El verbo lo pone HTTP, que es lo
            que vemos en el nivel siguiente.</p>` },

    { t:"Nivel 2: los verbos de HTTP", view:"teoria", tree:0,
      q:{q:"Si /clientes/3 identifica siempre al mismo cliente, ¿cómo sabe el servidor si quiero verlo, modificarlo o borrarlo?",
         a:"Por el método HTTP. La URI dice sobre qué actúas; el verbo dice qué haces. GET para verlo, PUT para modificarlo y DELETE para borrarlo, todos sobre la misma dirección."},
      n:"Hasta ahora para hacer las peticiones se usaba GET o POST indistintamente. En el nivel dos las operaciones pasan a categorizarse de forma más estricta: dependiendo del tipo de operación se utiliza un método diferente.",
      h:`<table class="tbl">
           <tr><th>Método</th><th>Para qué</th><th>Equivalente en SQL</th><th>¿Cuerpo?</th></tr>
           <tr><td>GET</td><td>Consultar información</td><td>SELECT</td><td>No</td></tr>
           <tr><td>POST</td><td>Crear un registro nuevo</td><td>INSERT</td><td>Sí</td></tr>
           <tr><td>PUT</td><td>Actualizar un registro <b>por completo</b></td><td>UPDATE</td><td>Sí</td></tr>
           <tr><td>PATCH</td><td>Actualizar <b>una parte</b> del registro</td><td>UPDATE</td><td>Sí</td></tr>
           <tr><td>DELETE</td><td>Eliminar un registro</td><td>DELETE</td><td>No</td></tr>
           <tr><td>HEAD</td><td>Información del recurso sin devolverlo</td><td>—</td><td>No</td></tr>
         </table>
         <p>Hay dos más que te encontrarás al depurar tráfico de red:</p>
         <ul>
           <li><b>CONNECT</b>: establece una comunicación bidireccional. No hace falta lanzarlo: lo hace la propia API de HTTP.</li>
           <li><b>OPTIONS</b>: describe las opciones de comunicación del recurso. Muy usado con <b>CORS</b> para validar
               si el servidor acepta peticiones de otros orígenes.</li>
         </ul>
         <p class="warn">Este es el nivel en el que se encuentran hoy <b>la mayoría</b> de las arquitecturas REST
            que te vas a encontrar en una empresa.</p>` },

    { t:"Seguros e idempotentes", view:"teoria", tree:0,
      q:{q:"¿Por qué DELETE es idempotente si la segunda vez ya no hay nada que borrar?",
         a:"Porque el estado final del servidor es el mismo: el recurso no está. Idempotente no significa que la respuesta sea idéntica (la segunda vez puede ser un 404), sino que repetir la operación no cambia nada más."},
      n:"Hay dos características que conviene tener muy claras: los métodos seguros y los idempotentes.",
      h:`<div class="cols">
           <div class="box ok"><h4>Seguros</h4><p>No modifican el estado del sistema; solo recuperan información.</p>
             <p class="s"><b>GET</b> y <b>HEAD</b>.</p></div>
           <div class="box"><h4>Idempotentes</h4><p>Se obtiene el mismo resultado sin importar cuántas veces se repitan.</p>
             <p class="s"><b>GET</b>, <b>HEAD</b>, <b>PUT</b> y <b>DELETE</b>.</p></div>
         </div>
         <p>El resto no son ni seguros ni idempotentes. <code>POST</code> es el ejemplo claro: lanzarlo dos veces
            crea <b>dos</b> clientes.</p>
         <p class="warn">Aunque a nivel de programación se puede hacer más de una cosa en una petición — por ejemplo,
            actualizar y eliminar a la vez — <b>no se debe</b>: rompe la idea básica de los servicios REST.</p>
         <p class="note">Una ventaja nada menor de ir sobre HTTP: los administradores de sistemas, de redes y los
            responsables de seguridad ya saben configurar este tráfico. No es nada nuevo para ellos.</p>` },

    { t:"Nivel 3: HATEOAS", view:"teoria", tree:0, img:["hateoas-dia"],
      n:"Todavía queda un nivel más, el que se denomina HATEOAS: Hypertext As The Engine Of Application State. Vamos a verlo con clientes y cuentas.",
      h:`<p>Supón que quieres el cliente 1 y sus cuentas. Con una arquitectura de <b>nivel 2</b>:</p>
         <ol>
           <li><code>GET /clientes/1</code> para el cliente.</li>
           <li><code>GET /clientes/1/cuentas</code> para sus cuentas.</li>
         </ol>
         <p class="warn">El cliente que consume la API asume un <b>acoplamiento muy alto</b>: tiene que conocerse de
            memoria las dos URI. Si mañana cambias una, rompes a todos los que te consumen.</p>
         <p>Con <b>HATEOAS</b> el recurso Cliente <b>lleva dentro los enlaces</b> a sus recursos relacionados:</p>
         <pre class="mini">"_links": {
  "self":        { "href": "http://localhost:8888/ws/clientes/1" },
  "cuentas":     { "href": "http://localhost:8888/ws/clientes/1/cuentas" },
  "direcciones": { "href": "http://localhost:8888/ws/clientes/1/direcciones" }
}</pre>
         <p>El cliente <b>descubre</b> las rutas en la respuesta en lugar de llevarlas a fuego. Eso aumenta la
            flexibilidad y reduce el acoplamiento.</p>
         <p class="note">Implica modificar los DTO: en lugar de una lista de direcciones o de cuentas, un enlace al
            recurso que trae cada lista. Lo haremos en el último capítulo.</p>` },

    { t:"El JSON del nivel 3", file:"jsonNivel3", lines:[11,12,13,14,15,16,17,18,19,20,21,22,23,24], view:"split", side:"teoria", tree:0,
      n:"Así quedaría el JSON de un cliente con sus enlaces. Fíjate en que cada enlace tiene una relación, el rel, y una dirección, el href.",
      h:`<p>Cada enlace tiene dos partes:</p>
         <dl>
           <dt>rel</dt><dd>Qué relación guarda con este recurso. <code>self</code> es él mismo; el resto son nombres que eliges tú.</dd>
           <dt>href</dt><dd>La dirección completa del recurso relacionado.</dd>
         </dl>
         <p class="note">Este es el formato de los apuntes, con <code>links</code> como array. Spring HATEOAS, que
            usaremos al final, genera el formato <b>HAL</b>, donde los enlaces van en un objeto <code>_links</code>
            indexado por el nombre de la relación. La idea es exactamente la misma.</p>` }
  ]},

  { id:"s2", title:"Cabeceras, estados y tipos MIME", steps:[
    { t:"Códigos de estado", view:"teoria", tree:0,
      q:{q:"Si pides un cliente que no existe, ¿qué devuelves: un 200 con el cuerpo vacío o un 404?",
         a:"Un 404. El 200 significa «aquí tienes lo que pediste», y no se lo estás dando. Un cliente que reciba 200 con cuerpo vacío no tiene forma de distinguir «no existe» de «existe pero no tiene datos»."},
      n:"Al enviar y recibir mensajes con servicios REST es necesario conocer los códigos de estado. Estos son los más utilizados.",
      h:`<table class="tbl">
           <tr><th>Código</th><th>Significado</th></tr>
           <tr><td>200 OK</td><td>La respuesta fue correcta. Es el código por defecto.</td></tr>
           <tr><td>201 Created</td><td>Se ha creado el recurso. El natural tras un POST.</td></tr>
           <tr><td>204 No Content</td><td>Sin contenido; el navegador sigue mostrando el documento previo.</td></tr>
           <tr><td>301 Moved Permanently</td><td>El documento ha cambiado de ubicación de forma permanente.</td></tr>
           <tr><td>302 Found</td><td>El documento se ha movido temporalmente.</td></tr>
           <tr><td>401 Unauthorized</td><td>No se tiene permiso: recurso protegido sin la autorización correspondiente.</td></tr>
           <tr><td>404 Not Found</td><td>El recurso solicitado no está en el servidor.</td></tr>
           <tr><td>409 Conflict</td><td>Conflicto con el estado actual; por ejemplo, un email duplicado.</td></tr>
           <tr><td>500 Internal Server Error</td><td>El servidor lanzó una excepción irrecuperable.</td></tr>
         </table>
         <p>Las <b>cabeceras de petición</b> traen metadatos: el método usado, la IP y el dominio de quien la hace,
            el recurso solicitado, el navegador…</p>` },

    { t:"Tipos MIME", view:"teoria", tree:0,
      n:"Las cabeceras de respuesta indican al cliente cómo debe comportarse. Para indicar el tipo de respuesta se usan los tipos MIME, el estándar de internet para definir qué tipo de información recibirá el cliente.",
      h:`<p>Los <b>tipos MIME</b> (<i>Multipurpose Internet Mail Extensions</i>) definen qué tipo de información
         recibe el cliente. Un mismo recurso puede devolver varios:</p>
         <table class="tbl">
           <tr><td>application/json</td><td>Mensaje JSON</td></tr>
           <tr><td>application/xml</td><td>Mensaje XML</td></tr>
           <tr><td>text/html</td><td>Salida HTML</td></tr>
           <tr><td>text/plain</td><td>Texto plano</td></tr>
           <tr><td>application/octet-stream</td><td>Datos binarios</td></tr>
         </table>
         <p>Sirven también para devolver hojas de Excel, PDF, audio o vídeo en lugar de solo texto.</p>
         <p class="note">Nosotros trabajaremos siempre con <b>application/json</b>, que es además lo que
            <code>@RestController</code> produce por defecto.</p>` },

    { t:"La misma información en XML", file:"jsonXml", lines:[1,2,3,4,5,6,7,8,9,10,11], view:"split", side:"teoria", tree:0,
      n:"Y este sería el mismo cliente representado en X M L. Mismo recurso, distinta representación: eso es lo que significa la erre de REST, representational.",
      h:`<p>Mismo recurso, otra representación. El cliente pide una u otra con la cabecera <code>Accept</code>, y el
         servidor responde con <code>Content-Type</code>.</p>
         <p>Por eso REST se llama <i>Representational</i> State Transfer: lo que viaja no es el objeto del servidor,
            sino una <b>representación</b> suya.</p>` }
  ]}
]},

/* =========================================================
   2. ANOTACIONES DE SPRING BOOT
   ========================================================= */
{ id:"c2", title:"Anotaciones de Spring Boot", sections:[

  { id:"s3", title:"El proyecto demo7", steps:[
    { t:"Creamos demo7", view:"teoria", tree:0, img:["deps-demo7"],
      n:"Vamos a seguir usando nuestro proyecto, pero creamos uno nuevo llamado demo siete. Copiamos todo el código de demo seis salvo la clase que arranca el proyecto.",
      h:`<ol>
           <li>Creamos un proyecto nuevo, <code>demo7</code>, con los mismos <i>starters</i> que <code>demo6</code>.</li>
           <li>Copiamos <b>todo</b> el código de <code>demo6</code>. La única clase que <b>no</b> nos llevamos es
               <code>Demo6Application.java</code>, porque es la que arranca el proyecto y <code>demo7</code> ya tiene la suya.</li>
         </ol>
         <p class="note">No hace falta ninguna dependencia nueva para empezar: <code>spring-boot-starter-web</code>,
            que ya tienes, trae todo lo necesario para exponer servicios REST, incluido <b>Jackson</b>, que es quien
            convierte tus objetos en JSON.</p>` },

    { t:"@RestController", file:"Rest@1", lines:[7,8], view:"split", side:"teoria", tree:1,
      q:{q:"¿Qué diferencia hay entre @Controller y @RestController?",
         a:"@Controller devuelve el nombre de una vista, que Thymeleaf renderiza como HTML. @RestController devuelve el objeto directamente, que Jackson convierte a JSON. Es equivalente a poner @Controller y @ResponseBody en todos los métodos."},
      n:"Crear una clase que exponga un método como servicio REST en Spring Boot es muy simple. La anotación @RestController debe aparecer al inicio de la clase e indica que esa clase se comportará como un servicio web que devuelve, por defecto, JSON.",
      h:`<p><code>@RestController</code> indica que la clase se comporta como un servicio web que devuelve, por
         defecto, <b>JSON</b>. Spring prepara todas las dependencias y comportamientos necesarios para que creemos
         los <b>endpoints</b> de este controlador.</p>
         <p>Creamos la clase <code>ClienteRestController.java</code> en un paquete nuevo,
            <code>com.example.demo.web.webservice</code>, separado de los controladores de siempre.</p>
         <p class="note">A partir de ahora las acciones del controlador reciben el nombre de <b>endpoints</b>.</p>` },

    { t:"@RequestMapping y el prefijo /ws", file:"Rest@2", lines:[8,9], view:"split", side:"teoria", tree:1,
      q:{q:"¿Qué pasaría si mapearas el controlador REST también en /clientes?",
         a:"Que tendrías dos controladores compitiendo por la misma URL: el de Thymeleaf y el REST. Spring no sabría a cuál mandar la petición y la aplicación fallaría al arrancar o al invocarla."},
      n:"@RequestMapping permite asignar solicitudes web a clases o a métodos concretos. Cuando se usa a nivel de clase crea una U R I base para todo el controlador.",
      h:`<p><code>@RequestMapping("/ws")</code> crea la <b>URI base</b> del controlador. A partir de ahí, cada método
         añade su propio trozo de ruta.</p>
         <p class="warn"><b>Por qué el prefijo <code>/ws</code>.</b> En <code>ClienteController</code> ya tenemos
            mapeada la URL <code>/clientes</code> para las vistas de Thymeleaf. Si el controlador REST mapeara
            también <code>/clientes</code>, tendríamos <b>dos controladores sobre la misma URL</b> y dará error al
            ejecutarlo. Con <code>/ws</code> queda claro qué es REST y qué no.</p>
         <pre class="mini">http://localhost:8888/clientes      → vista HTML (Thymeleaf)
http://localhost:8888/ws/clientes   → datos JSON (REST)</pre>` },

    { t:"Las anotaciones de cada verbo", view:"teoria", tree:1,
      n:"Podríamos usar @RequestMapping con el atributo method, pero no lo haremos. Usaremos las anotaciones específicas de cada verbo, que son más cortas y se leen mejor.",
      h:`<p>Se puede escribir <code>@RequestMapping(method = RequestMethod.GET)</code>, pero hay una anotación
         específica para cada verbo, que es lo que usaremos:</p>
         <table class="tbl">
           <tr><td>@GetMapping</td><td>Solicitar información de un recurso</td></tr>
           <tr><td>@PostMapping</td><td>Enviar información para crear un recurso</td></tr>
           <tr><td>@PutMapping</td><td>Enviar información para modificar un recurso entero</td></tr>
           <tr><td>@PatchMapping</td><td>Actualizar una parte del recurso</td></tr>
           <tr><td>@DeleteMapping</td><td>Eliminar un recurso</td></tr>
         </table>
         <h4>De dónde salen los parámetros</h4>
         <table class="tbl">
           <tr><td>@PathVariable</td><td>Va en la ruta: <code>/clientes/{idCliente}</code></td></tr>
           <tr><td>@RequestParam</td><td>Va tras la <code>?</code>: <code>?apellidos=Dic&amp;page=0</code></td></tr>
           <tr><td>@RequestBody</td><td>Va en el cuerpo de la petición, normalmente un JSON</td></tr>
         </table>
         <p class="note"><code>@Produces</code> indica el tipo MIME que se envía al cliente y <code>@Consumes</code>
            el que se acepta. Por defecto se produce JSON, así que no las necesitaremos.</p>` }
  ]},

  { id:"s4", title:"Adaptando los DTO a JSON", steps:[
    { t:"Jackson y el problema de siempre", file:"ClienteDTO@0", lines:[22,23,25,26], view:"split", side:"api", api:{m:"GET", u:"/ws/clientes/1", modo:"ciclos"}, tree:1,
      q:{q:"En la Unidad 7 resolvimos esto con @ToString.Exclude. ¿Por qué no vale aquí?",
         a:"Porque @ToString.Exclude solo afecta al método toString() que genera Lombok. Jackson no usa toString(): recorre los getters. Es el mismo problema, pero por otro camino, y necesita sus propias anotaciones."},
      n:"Los D T O se convierten a JSON de forma automática: Spring usa el mapeador Jackson. Pero aparece el problema de siempre, la recurrencia infinita cuando el objeto contiene referencias cruzadas.",
      h:`<p>Spring usa <b>Jackson</b> para transformar los DTO en JSON. Y aparece el mismo fantasma de la unidad
         anterior: la <b>recurrencia infinita</b> cuando hay referencias cruzadas.</p>
         <p>Un <code>ClienteDTO</code> lleva su <code>RecomendacionDTO</code>, que lleva su <code>ClienteDTO</code>,
            que lleva su <code>RecomendacionDTO</code>…</p>
         <p class="warn">Aprendimos a evitar el <code>StackOverflowError</code> del <code>toString()</code> con
            <code>@ToString.Exclude</code>, de Lombok. <b>Ese arreglo no sirve aquí</b>: Jackson no llama a
            <code>toString()</code>, recorre los <i>getters</i>.</p>
         <p>Pulsa <b>Enviar</b> en el panel de la derecha y mira lo que saldría sin las anotaciones nuevas.</p>` },

    { t:"Las anotaciones de Jackson", view:"teoria", tree:1,
      n:"La solución llega con anotaciones nuevas, cuatro en concreto.",
      h:`<dl>
           <dt>@JsonIgnore</dt><dd>Este atributo no se convierte. Queda fuera del JSON.</dd>
           <dt>@JsonManagedReference</dt><dd>Marca el lado <b>padre</b>: su información sí se muestra, hacia delante.</dd>
           <dt>@JsonBackReference</dt><dd>Marca el lado <b>hijo</b>: corta el camino de vuelta y evita el bucle. Es la pareja de la anterior.</dd>
           <dt>@JsonIgnoreProperties({"a","b"})</dt><dd>A nivel de clase, permite ignorar una o varias propiedades.</dd>
         </dl>
         <p class="note">La pareja <b>managed / back</b> es la clave: una relación bidireccional se recorre en un
            solo sentido. El padre lleva <code>@JsonManagedReference</code>, el hijo
            <code>@JsonBackReference</code>.</p>` },

    { t:"ClienteDTO: el lado padre", file:"ClienteDTO@1", lines:[25,26,27,29,30,31,36,37,38], view:"split", side:"teoria", tree:1,
      n:"En ClienteDTO ponemos @JsonManagedReference sobre la recomendación y sobre la lista de cuentas, porque es el padre. Y sobre la lista de clientes direcciones ponemos @JsonIgnore, porque ahí ni siquiera nos interesa mostrarla.",
      h:`<p>Tres decisiones distintas sobre el mismo DTO:</p>
         <ul>
           <li><code>recomendacionDTO</code> y <code>listaCuentasDTO</code> llevan <code>@JsonManagedReference</code>:
               <b>sí</b> queremos que viajen dentro del cliente.</li>
           <li><code>listaClientesDireccionesDTO</code> lleva <code>@JsonIgnore</code>: la relación N a N con atributos
               no aporta nada aquí y complicaría el JSON.</li>
           <li>La antigua <code>listaDireccionesDTO</code> queda comentada.</li>
         </ul>` },

    { t:"RecomendacionDTO y CuentaDTO: el lado hijo", file:"RecomendacionDTO@1", lines:[16,17,18], view:"split", side:"teoria", tree:1,
      n:"Y en RecomendacionDTO y en CuentaDTO ponemos @JsonBackReference sobre la referencia al cliente. Con eso el camino de vuelta queda cortado y el bucle desaparece.",
      h:`<p>Las dos clases hijas hacen lo mismo: <code>@JsonBackReference</code> sobre su <code>clienteDTO</code>.</p>
         <p>Resultado: al pedir un cliente, el JSON trae su recomendación y sus cuentas, pero esas <b>no</b> vuelven
            a traer el cliente. El ciclo se rompe.</p>
         <p class="note">Abre <code>CuentaDTO.java</code> en el árbol de la izquierda: lleva exactamente la misma
            anotación.</p>` },

    { t:"El JSON que sale ahora", view:"api", api:{m:"GET", u:"/ws/clientes/1"}, tree:1, img:["json-sin-ciclos"],
      n:"Si ahora pedimos la lista de clientes obtenemos un JSON con la recomendación y la lista de cuentas, pero sin crear una referencia circular. Pruébalo tú: pulsa Enviar.",
      h:`<p>Ahí está: la recomendación y las cuentas dentro del cliente, y ninguna de las dos devuelve el cliente.</p>
         <p>Prueba también <code>/ws/clientes</code> sin el id, para ver la colección entera.</p>` },

    { t:"Un detalle que chirría", view:"api", api:{m:"GET", u:"/ws/clientes/2"}, tree:1,
      q:{q:"Un desarrollador externo consume tu API y ve el campo listaCuentasDTO. ¿Qué problema hay?",
         a:"Que le estás filtrando tu organización interna. «DTO» es un detalle de cómo programas tú, no significa nada para quien consume la API. Debería llamarse simplemente «cuentas»."},
      n:"Llegados a este punto nos damos cuenta de que el JSON envía nombres como recomendacionDTO o listaCuentasDTO. Esos nombres pertenecen a la parte interna del desarrollo, y ahora quedan expuestos a cualquiera que use nuestros endpoints. Quizás los nombres correctos deberían haber sido recomendación y cuentas.",
      h:`<p>Mira los nombres de los campos en la respuesta: <code>recomendacionDTO</code>,
         <code>listaCuentasDTO</code>. Son nombres de <b>tu</b> código, no del contrato público de la API.</p>
         <p>Se arregla con una anotación más:</p>
         <pre class="mini">@JsonProperty("cuentas")
private List&lt;CuentaDTO&gt; listaCuentasDTO;</pre>
         <p class="note">Es un buen recordatorio de que una API pública es un <b>contrato</b>. Una vez publicada,
            cambiar el nombre de un campo rompe a todos los que ya la consumen.</p>` }
  ]}
]},

/* =========================================================
   3. LAS OPERACIONES
   ========================================================= */
{ id:"c3", title:"Las operaciones REST", sections:[

  { id:"s5", title:"Lectura (GET)", steps:[
    { t:"Listar los clientes", file:"Rest@3", lines:[28,29,30,36,37], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes"}, tree:1, img:["pm-get-lista"],
      n:"Empezamos por el método de listar clientes, que no recibe ni parámetros de ruta, ni de consulta, ni cuerpo. Fíjate en que devuelve un ResponseEntity, que es el contenedor que lleva el cuerpo y el código de estado.",
      h:`<p>El endpoint más sencillo que existe: sin <i>path params</i>, sin <i>query params</i> y sin cuerpo.</p>
         <p>Lo único nuevo es el tipo de retorno: <code>ResponseEntity&lt;List&lt;ClienteDTO&gt;&gt;</code>.
            <b>ResponseEntity</b> es un contenedor de respuesta HTTP que lleva el <b>cuerpo</b> y el
            <b>código de estado</b>.</p>
         <pre class="mini">return new ResponseEntity&lt;&gt;(listaClientesDTO, HttpStatus.OK);</pre>
         <p class="note">La URL completa es <code>http://localhost:8888/ws/clientes</code>: el <code>/ws</code> del
            <code>@RequestMapping</code> de la clase más el <code>/clientes</code> del <code>@GetMapping</code>.</p>` },

    { t:"Filtrar con @RequestParam", file:"Rest@4", lines:[1,2,3,4,8,9,10,11,12,13], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes?apellidos=ma"}, tree:1, img:["pm-get-apellidos","pm-get-param"],
      q:{q:"¿Por qué defaultValue = \"\" y no dejar el parámetro sin valor por defecto?",
         a:"Porque sin defaultValue el parámetro sería obligatorio: una petición a /ws/clientes sin ?apellidos daría un 400. Con la cadena vacía por defecto, el mismo endpoint sirve para «todos» y para «filtrados»."},
      n:"Vamos a modificar el método para poder recibir un parámetro en la solicitud: los apellidos, completos o parciales, para filtrar los clientes.",
      h:`<p><code>@RequestParam</code> recoge lo que viene detrás de la <code>?</code>. Con
         <code>defaultValue = ""</code> el parámetro pasa a ser opcional.</p>
         <pre class="mini">GET /ws/clientes              → todos
GET /ws/clientes?apellidos=ma → los que contienen "ma"</pre>
         <p>El método <code>findByApellidos()</code> del servicio no estaba implementado, pero es muy sencillo:
            en el repositorio basta con declarar</p>
         <pre class="mini">List&lt;Cliente&gt; findByApellidosContainingIgnoreCase(String apellidos);</pre>
         <p>y Spring Data deduce la consulta del propio nombre del método.</p>
         <p class="warn">Si el <code>@RequestMapping</code> de la clase ya valiera <code>"/ws/clientes"</code>, el
            <code>@GetMapping</code> <b>no</b> debe repetir <code>"/clientes"</code>.</p>` },

    { t:"El repositorio que lo hace posible", file:"RepoApellidos", lines:[16,17,19,20], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes?apellidos=er"}, tree:1,
      n:"Así queda el repositorio. Fíjate en que no escribimos ninguna consulta: Spring Data la deduce leyendo el nombre del método.",
      h:`<p><code>findByApellidosContainingIgnoreCase</code> se lee solo:</p>
         <pre class="mini">findBy  Apellidos  Containing      IgnoreCase
   ↓        ↓            ↓              ↓
 busca   el campo    que contenga   sin distinguir
                                    mayúsculas</pre>
         <p>Spring Data genera <code>WHERE LOWER(apellidos) LIKE LOWER('%?%')</code> sin que escribas una línea de SQL.</p>
         <p class="note"><code>findByEmail</code> devuelve un <code>Optional</code>: lo usaremos más adelante para
            detectar emails duplicados y lanzar un 409.</p>` },

    { t:"Un cliente por su id", file:"Rest@5", lines:[1,2,3,11,12,13,14,15], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes/3"}, tree:1, img:["pm-get-id"],
      n:"Ahora el método findById, que obtiene un cliente a través de un id. En caso de no encontrarlo devolvemos un estado de no encontrado. Recuerda que los resultados siempre se devuelven dentro del objeto ResponseEntity.",
      h:`<p><code>@PathVariable</code> recoge el <code>{idCliente}</code> de la ruta.</p>
         <p>Lo importante está en el <code>if</code>: si no hay cliente, devolvemos
            <code>HttpStatus.NOT_FOUND</code> <b>sin cuerpo</b>. Si lo hay, el cliente con un 200.</p>
         <p>Prueba en el panel con <code>/ws/clientes/3</code> y después con <code>/ws/clientes/333</code>.</p>` },

    { t:"Cuando no existe", view:"api", api:{m:"GET", u:"/ws/clientes/333"}, tree:1, img:["pm-get-404"],
      n:"Y si pedimos un cliente que no existe obtenemos un 404, Not Found, con el cuerpo vacío. Más adelante veremos cómo devolver además un mensaje que explique qué ha pasado.",
      h:`<p>404 y cuerpo vacío. Correcto, pero poco amable: quien consume la API sabe que algo falló, pero no qué.</p>
         <p class="note">En el último capítulo montaremos una <b>gestión centralizada de errores</b> para devolver
            también un mensaje, la ruta que falló y la hora.</p>` }
  ]},

  { id:"s6", title:"Inserción (POST)", steps:[
    { t:"@RequestBody", file:"Rest@6", lines:[1,2,3,7,9,10,11,12], view:"split", side:"api",
      api:{m:"POST", u:"/ws/clientes", body:'{\n  "nif": "65487634T",\n  "nombre": "León",\n  "apellidos": "Sánchez",\n  "claveSeguridad": "6478",\n  "email": "leonsanchez3456@aol.net",\n  "fechaNacimiento": "1976-02-07"\n}'},
      tree:1, img:["pm-post"],
      q:{q:"¿Por qué el JSON que envías no lleva el campo id?",
         a:"Porque todavía no existe: lo asigna la base de datos al insertar. Por eso el servicio devuelve el objeto ya guardado, para que el cliente sepa qué id le ha tocado."},
      n:"Es la primera operación que necesita almacenar un cliente nuevo. El controlador recibe un D T O enviado desde una aplicación, en este caso Postman. La solicitud se mapea con @PostMapping, el objeto viene como JSON en el cuerpo de la petición y lo recogemos con @RequestBody.",
      h:`<p><code>@RequestBody</code> le dice a Spring: «coge el JSON del cuerpo y conviértelo en un
         <code>ClienteDTO</code>». De eso se encarga Jackson, otra vez.</p>
         <p>Hemos modificado también la capa de servicio para que, una vez almacenado el objeto, <b>lo devuelva</b>:
            así disponemos del objeto guardado <b>con su id</b>. Esta modificación no afecta en nada a la capa de
            visualización con Thymeleaf.</p>
         <p>Edita el cuerpo en el panel de la derecha y pulsa <b>Enviar</b>. Después consulta
            <code>/ws/clientes</code> y verás tu cliente nuevo en la lista.</p>` },

    { t:"Qué pasa si el email ya existe", view:"api",
      api:{m:"POST", u:"/ws/clientes", body:'{\n  "nif": "11111111A",\n  "nombre": "Repetido",\n  "apellidos": "Duplicado",\n  "email": "w-phelps@aol.ca"\n}'},
      tree:1,
      n:"Prueba a dar de alta un cliente con un email que ya está en la base de datos. La respuesta es un 409, Conflict: la petición está bien formada, pero choca con el estado actual del servidor.",
      h:`<p><b>409 Conflict</b> es el código para «te he entendido, pero no puedo: choca con lo que ya hay».</p>
         <p>No es un 400 (la petición está bien formada) ni un 500 (no es culpa del servidor). Es un conflicto de datos.</p>
         <p class="note">La lógica vive en el servicio, no en el controlador: es el servicio quien consulta
            <code>findByEmail</code> y lanza la excepción. Lo veremos en el capítulo de errores.</p>` }
  ]},

  { id:"s7", title:"Actualización (PUT)", steps:[
    { t:"Comprobar antes de guardar", file:"Rest@7", lines:[1,2,3,7,8,9,10,12,13,14,15,16,17], view:"split", side:"api",
      api:{m:"PUT", u:"/ws/clientes", body:'{\n  "id": 5,\n  "nif": "51724739D",\n  "nombre": "Diana",\n  "apellidos": "Dickerson Modificada",\n  "claveSeguridad": "5053",\n  "email": "d-dickerson5965@aol.net"\n}'},
      tree:1, img:["pm-put"],
      n:"Para actualizar un objeto necesitamos recibirlo actualizado y completo en la solicitud. No podemos guardarlo inmediatamente, porque podría no existir. Por eso comprobamos su existencia y, si es positivo, guardamos el objeto recibido.",
      h:`<p>La secuencia tiene tres pasos y el del medio es el que suele olvidarse:</p>
         <ol>
           <li>Recibir el objeto completo por <code>@RequestBody</code>.</li>
           <li><b>Comprobar que existe</b>. Si no, 404.</li>
           <li>Guardarlo, que actualizará la versión anterior.</li>
         </ol>
         <p class="warn">Si guardaras directamente sin comprobar, un <code>save()</code> con un id que no existe
            <b>crearía</b> un registro nuevo en lugar de actualizar. El PUT se habría convertido en un POST
            encubierto.</p>
         <p class="note">Podríamos haber usado <code>@PatchMapping</code>, y de hecho es más recomendable, puesto
            que solo modificaría los campos necesarios.</p>` },

    { t:"PUT sobre algo que no existe", view:"api",
      api:{m:"PUT", u:"/ws/clientes", body:'{\n  "id": 999,\n  "nombre": "Fantasma",\n  "apellidos": "Inexistente",\n  "email": "fantasma@nadie.com"\n}'},
      tree:1,
      n:"Y si intentamos actualizar un cliente que no existe, la comprobación nos salva: 404.",
      h:`<p>Aquí se ve el valor del paso 2. Sin esa comprobación tendrías un cliente nuevo con id 999 y un alta
         fantasma en la base de datos.</p>` }
  ]},

  { id:"s8", title:"Borrado (DELETE)", steps:[
    { t:"La operación más sencilla", file:"Rest@8", lines:[1,2,3,7,8,9,10,12], view:"split", side:"api",
      api:{m:"DELETE", u:"/ws/clientes/12"}, tree:1, img:["pm-delete"],
      q:{q:"¿Por qué DELETE no lleva @RequestBody?",
         a:"Porque no le hace falta: con el identificador de la ruta ya sabe qué borrar. Y porque el estándar HTTP dice que DELETE no soporta payload."},
      n:"Borrar es muy sencillo, ya que solo necesitamos el identificador del objeto que queremos borrar, que vendrá en la U R I como variable de ruta.",
      h:`<p>Solo el id, y va en la ruta. Nada de cuerpo.</p>
         <p>Hemos programado un borrado sencillo que devuelve un texto. Prueba a borrar el cliente 12 y después
            consulta <code>/ws/clientes</code>: ya no está.</p>
         <p class="note">Hay quien prefiere devolver <b>204 No Content</b> en lugar de 200 con un mensaje. Las dos
            opciones son válidas; lo importante es ser coherente en toda la API.</p>` }
  ]},

  { id:"s9", title:"Paginando los resultados", steps:[
    { t:"Por qué paginar", view:"teoria", tree:1,
      q:{q:"Tu tabla de clientes tiene 50.000 filas. ¿Qué pasa con GET /ws/clientes?",
         a:"Que el servidor construye 50.000 DTO en memoria, los convierte a JSON y manda varios megabytes por la red. El cliente, que probablemente solo quería los diez primeros, tarda una eternidad y el servidor se resiente con cada petición."},
      n:"El método findAll nos trae todos los clientes que haya en la tabla, y esto puede ser muy costoso para el servidor. Lo más correcto sería ir solicitando clientes poco a poco, conforme los vayamos necesitando.",
      h:`<p>Para eso usamos <b>Page</b> en lugar de <b>List</b>. <code>Page</code> no es solo la lista: incluye
         los metadatos que el cliente necesita para navegar.</p>
         <table class="tbl">
           <tr><td>content</td><td>La lista de clientes de esta página</td></tr>
           <tr><td>number</td><td>Número de página actual</td></tr>
           <tr><td>size</td><td>Tamaño de la página</td></tr>
           <tr><td>totalPages</td><td>Total de páginas</td></tr>
           <tr><td>totalElements</td><td>Total de elementos</td></tr>
         </table>
         <p>Y <b>Pageable</b> es el objeto que Spring crea automáticamente a partir de los parámetros de la petición:
            <code>page</code>, <code>size</code> y <code>sort</code>.</p>
         <pre class="mini">GET /ws/clientes?page=0&amp;size=10&amp;sort=nombre,asc</pre>
         <p class="note">Es ideal para listados grandes, y no cuesta casi nada: el método
            <code>findAll(Pageable)</code> ya viene implementado en <code>JpaRepository</code>.</p>` },

    { t:"El endpoint paginado", file:"Rest@9", lines:[1,2,3,5,7], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes?page=0&size=5"}, tree:1, img:["pm-page"],
      n:"Creamos una operación nueva, getAll, que recibe como parámetro la estructura Pageable. Con @PageableDefault fijamos un tamaño de página por defecto, de forma que aunque el cliente no pida nada, nunca devolvemos la tabla entera.",
      h:`<p>Dos cosas que mirar:</p>
         <ul>
           <li><code>@PageableDefault(size = 5)</code> pone una red de seguridad: si el cliente no indica tamaño,
               se devuelven 5, no todos.</li>
           <li>El método <b>no</b> devuelve <code>ResponseEntity</code>, sino <code>Page</code> directamente. Es
               legal: Spring devolverá siempre 200. Lo comentamos en el capítulo siguiente.</li>
         </ul>
         <p>Juega con el panel: cambia <code>page=1</code>, <code>size=3</code>, añade
            <code>&amp;sort=apellidos,asc</code>.</p>` },

    { t:"El servicio y el repositorio", file:"ServiceImpl@1", lines:[10,11,12,13,14,15,16], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes?page=1&size=3&sort=apellidos,asc"}, tree:1,
      n:"En el servicio, el método getAll recibe el Pageable, se lo pasa tal cual al repositorio y transforma cada entidad en D T O con un map. El método findAll con Pageable ya está implementado en JpaRepository, así que podemos usarlo directamente.",
      h:`<pre class="mini">clienteRepository.findAll(pageable)
                 .map(c -&gt; ClienteDTO.convertToDTO(c));</pre>
         <p>Un <code>Page</code> tiene <code>map()</code>, igual que un <code>Stream</code>: transformas el contenido
            y los metadatos de paginación se conservan.</p>
         <p class="note">La paginación la resuelve la base de datos con <code>LIMIT</code> y <code>OFFSET</code>.
            Nunca se traen las 50.000 filas a memoria para quedarse con tres.</p>` }
  ]}
]},

/* =========================================================
   4. ERRORES Y VALIDACIÓN
   ========================================================= */
{ id:"c4", title:"Errores y validación", sections:[

  { id:"s10", title:"Gestión centralizada de errores", steps:[
    { t:"¿Hace falta ResponseEntity?", view:"teoria", tree:1,
      n:"En principio no es obligatorio usar ResponseEntity en los métodos: es opcional, pero muy recomendable según lo que quieras controlar en la respuesta.",
      h:`<div class="cols">
           <div class="box bad"><h4>Sin ResponseEntity</h4>
             <p>Spring devuelve siempre <b>200 OK</b> de forma automática.</p>
             <p class="s">No manejas códigos HTTP. Vale para un prototipo.</p></div>
           <div class="box ok"><h4>Con ResponseEntity</h4>
             <p>Defines <b>status</b>, <b>headers</b> y <b>body</b>.</p>
             <p class="s">Control exhaustivo. Es lo que queremos.</p></div>
         </div>
         <p>Pero si cada método tiene que comprobar si existe, si hay conflicto, si el cuerpo es válido… el
            controlador se llena de <code>if</code> y el mismo código se repite en todas partes.</p>
         <p class="warn">La solución es una <b>gestión centralizada</b>: un único sitio donde capturar y manejar las
            excepciones de todos los controladores. Mejora la limpieza del código y la consistencia de las respuestas.</p>` },

    { t:"@RestControllerAdvice", view:"teoria", tree:1, img:["paquete-exception"],
      q:{q:"¿Qué diferencia hay entre @ControllerAdvice y @RestControllerAdvice?",
         a:"@RestControllerAdvice combina @ControllerAdvice con @ResponseBody: todos sus métodos devuelven el cuerpo de la respuesta directamente, como JSON, sin intentar renderizar una vista. Es la especialización para APIs REST."},
      n:"Esto se logra con @ControllerAdvice y @ExceptionHandler. En nuestro caso no usaremos @ControllerAdvice sino @RestControllerAdvice.",
      h:`<table class="tbl">
           <tr><td>@ControllerAdvice</td><td>Aplica a todos los controladores. Ideal para MVC tradicional, que devuelve vistas HTML.</td></tr>
           <tr><td>@RestControllerAdvice</td><td>Especialización para APIs REST. Combina <code>@ControllerAdvice</code> y <code>@ResponseBody</code>.</td></tr>
         </table>
         <h4>Por qué usarlo</h4>
         <ul>
           <li>Centraliza la gestión de errores.</li>
           <li>Separa responsabilidades.</li>
           <li>Hace el código más limpio y fácil de mantener.</li>
           <li>Permite personalizar las respuestas de error de manera uniforme.</li>
         </ul>
         <p>Creamos un paquete nuevo, <code>exception</code>, al mismo nivel que <code>model</code>,
            <code>repository</code>, <code>service</code> y <code>web</code>.</p>` },

    { t:"Nuestras excepciones", file:"ResourceNotFound", lines:[3,4,5,6,7], view:"split", side:"teoria", tree:2,
      n:"Definimos las excepciones que vamos a tratar. En este ejemplo son dos, pero podemos definir todas las que necesitemos: ResourceNotFoundException y ConflictException.",
      h:`<p>Dos clases minúsculas que extienden <code>RuntimeException</code>. Eso es todo.</p>
         <p>Su valor no está en el código, sino en el <b>nombre</b>: cuando el servicio lanza
            <code>ResourceNotFoundException</code>, está diciendo «esto es un 404» sin saber nada de HTTP.</p>
         <p class="note">Abre <code>ConflictException.java</code> en el árbol: es idéntica. Separar las dos permite
            mapear cada una a un código de estado distinto.</p>` },

    { t:"Un formato único de error", file:"ApiErrorDTO", lines:[9,10,11,12,13,15,16,17,18,19,20,21], view:"split", side:"teoria", tree:2,
      q:{q:"¿Por qué incluir el campo path y el timestamp si el cliente ya sabe qué pidió y cuándo?",
         a:"Porque el error no solo lo lee el cliente: queda en los registros, en las capturas de pantalla que te manda un compañero y en los tickets de soporte. Con la ruta y la hora puedes localizar la petición exacta en los logs del servidor."},
      n:"Tras declarar las excepciones es necesario definir un formato de error que comunicaremos siempre. Creamos una clase ApiErrorDTO que mantendrá un formato estándar de los errores que se producen.",
      h:`<p>Cinco campos, siempre los mismos, pase lo que pase:</p>
         <table class="tbl">
           <tr><td>status</td><td>El código HTTP: 404, 409, 400…</td></tr>
           <tr><td>error</td><td>Una etiqueta legible: NOT_FOUND, CONFLICT…</td></tr>
           <tr><td>message</td><td>El mensaje de negocio, el que explica qué pasó</td></tr>
           <tr><td>path</td><td>La URI que falló</td></tr>
           <tr><td>timestamp</td><td>Cuándo ocurrió</td></tr>
         </table>
         <p class="note">Un formato uniforme de error es de las cosas que más agradece quien consume una API. Puede
            escribir <b>un</b> manejador de errores en lugar de uno por endpoint.</p>` },

    { t:"El manejador global", file:"GlobalHandler", lines:[12,13,16,17,18,19,20,22,23,24,25,26,27,28,29], view:"split", side:"teoria", tree:2,
      n:"Ahora declaramos la clase que será el manejador global de excepciones. Llevará la anotación @RestControllerAdvice y métodos con @ExceptionHandler, que nos permite interceptar excepciones concretas lanzadas durante la ejecución de toda la aplicación y transformarlas en una respuesta HTTP controlada.",
      h:`<p>Mira la firma del método con calma:</p>
         <pre class="mini">@ExceptionHandler(ResourceNotFoundException.class)
public ResponseEntity&lt;ApiErrorDTO&gt; handleNotFound(
        ResourceNotFoundException ex,
        HttpServletRequest request)</pre>
         <dl>
           <dt>@ExceptionHandler(...)</dt><dd>Qué excepción intercepta este método.</dd>
           <dt>ex</dt><dd>La excepción capturada, de donde sale el mensaje.</dd>
           <dt>request</dt><dd>El contexto de la petición HTTP: la URL que falló, el método, la IP, las cabeceras. Sirve para <i>logging</i>, auditoría y depuración.</dd>
         </dl>
         <p>El manejador completo cubre cuatro casos: <b>404</b> no encontrado, <b>409</b> conflicto,
            <b>400</b> violación de restricciones y <b>500</b> para lo inesperado.</p>
         <p class="warn">El último, <code>@ExceptionHandler(Exception.class)</code>, es la red de seguridad: cualquier
            fallo que no hayas previsto sale igualmente con tu formato, y no con la página de error de Spring.</p>` },

    { t:"El servicio lanza las excepciones", file:"ServiceImpl@2", lines:[13,14,15,16,17,18,19,22,23,24,25,26], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes/333"}, tree:2, img:["pm-error"],
      n:"Ya tenemos un punto que captura todos los errores. Ahora solo queda modificar los servicios para que los generen. Fíjate en el orElseThrow: si el Optional viene vacío, lanza la excepción.",
      h:`<p>El patrón es siempre el mismo:</p>
         <pre class="mini">clienteRepository.findById(idCliente)
    .orElseThrow(() -&gt; new ResourceNotFoundException(
            "Cliente no encontrado con id: " + idCliente));</pre>
         <p>El <code>Optional</code> de la Unidad 7 se nos devuelve útil: en vez de un <code>if</code> con un
            <code>return null</code>, lanzamos la excepción y nos olvidamos.</p>
         <p>Prueba ahora <code>/ws/clientes/333</code> en el panel: mismo 404 que antes, pero con un cuerpo que
            explica qué ha pasado.</p>
         <p class="warn">Hay una errata que merece la pena que veas en los apuntes: en el método <code>delete</code>
            aparece <code>new ResourceNotFoundException(...)</code> sin el <code>throw</code> delante. Eso
            <b>crea</b> la excepción y la tira a la basura, así que el borrado sigue adelante. Tiene que ser
            <code>throw new ...</code>.</p>` }
  ]},

  { id:"s11", title:"Validación de los datos", steps:[
    { t:"Bean Validation", file:"pomVal", lines:[1,2,3,4,5], view:"split", side:"teoria", tree:2,
      q:{q:"El cliente manda un email sin arroba. ¿Dónde prefieres que falle: en el controlador, en el servicio o en la base de datos?",
         a:"Cuanto antes, mejor. Si lo detectas en el borde de la aplicación, devuelves un 400 claro sin haber tocado la base de datos. Si llega hasta la base de datos, el error será una excepción de constraint mucho más difícil de traducir a un mensaje útil."},
      n:"Hasta ahora hemos supuesto que el objeto viene de forma correcta. Pero eso es mucho suponer. Bean Validation nos permite declarar las reglas en el propio D T O.",
      h:`<p>Necesita la dependencia <code>spring-boot-starter-validation</code>, que suele venir ya incluida en los
         proyectos de Spring Boot.</p>
         <p>Las anotaciones más habituales:</p>
         <table class="tbl">
           <tr><td>@NotNull / @NotBlank / @NotEmpty</td><td>Obligatorio</td></tr>
           <tr><td>@Size(min, max)</td><td>Longitud</td></tr>
           <tr><td>@Min / @Max / @Positive</td><td>Rango numérico</td></tr>
           <tr><td>@Email</td><td>Formato de correo</td></tr>
           <tr><td>@Pattern(regexp)</td><td>Expresión regular</td></tr>
           <tr><td>@Past / @Future</td><td>Fechas anteriores o posteriores a hoy</td></tr>
         </table>
         <p class="note">Esta parte no está en los apuntes de la unidad, pero sí en el material de referencia del
            curso, y encaja aquí de forma natural: es el complemento del manejador de errores.</p>` },

    { t:"Las reglas, en el DTO", file:"ClienteDTOVal", lines:[16,17,18,20,21,22,24,25,26,28,29,30], view:"split", side:"api",
      api:{m:"POST", u:"/ws/clientes", body:'{\n  "nif": "123",\n  "nombre": "A",\n  "apellidos": "",\n  "email": "esto-no-es-un-email"\n}'},
      tree:2,
      n:"Las reglas se declaran en el propio D T O, junto al atributo, con su mensaje de error. Pulsa Enviar y mira lo que devuelve: un 400 con el detalle de cada campo que falla.",
      h:`<p>Cada regla lleva su <code>message</code>: ese es el texto que acabará viendo quien consume la API.</p>
         <p>La ventaja de declararlas aquí es que la regla vive <b>junto al dato</b>, no repartida por los
            controladores. Si mañana el NIF cambia de formato, hay un solo sitio que tocar.</p>
         <p class="note">Para distinguir el alta de la modificación (donde el <code>id</code> sí debe venir) existen
            los <b>grupos de validación</b>: <code>@Validated(OnCreate.class)</code> y
            <code>@Validated(OnUpdate.class)</code>.</p>` },

    { t:"@Valid y el 400", file:"RestVal", lines:[1,2,3,7,9], view:"split", side:"api",
      api:{m:"POST", u:"/ws/clientes", body:'{\n  "nif": "12345678Z",\n  "nombre": "Valentina",\n  "apellidos": "Correcta",\n  "email": "valentina@ejemplo.com"\n}'},
      tree:2,
      n:"En el controlador basta con añadir @Valid delante del @RequestBody. Si la validación falla, Spring lanza una MethodArgumentNotValidException antes incluso de entrar en el método.",
      h:`<p>Una palabra: <code>@Valid</code>. Si algo no cumple, el método <b>ni se ejecuta</b>.</p>
         <p>Fíjate también en que ahora devolvemos <code>HttpStatus.CREATED</code>, el <b>201</b>, que es el código
            correcto para un alta.</p>
         <p>Prueba este cuerpo, que sí es válido, y después vuelve al paso anterior con el inválido.</p>` },

    { t:"Recoger los errores de validación", file:"HandlerVal", lines:[1,2,3,4,6,7,8,9,10,12], view:"split", side:"teoria", tree:2,
      n:"Y en el manejador global añadimos un método más que captura esa excepción, recorre los errores de cada campo y devuelve un mapa con el nombre del campo y su mensaje.",
      h:`<p>El resultado es un JSON directamente consumible por un formulario:</p>
         <pre class="mini">{
  "nif": "El NIF debe tener 8 dígitos y una letra",
  "nombre": "El nombre debe tener entre 2 y 45 caracteres",
  "email": "El correo electrónico no es válido"
}</pre>
         <p>Un front puede recorrerlo y pintar cada mensaje bajo su campo, sin tener que interpretar cadenas.</p>
         <p class="note">Aquí devolvemos un <code>Map</code> en vez de un <code>ApiErrorDTO</code> porque los errores
            de validación son varios a la vez. Si quieres un formato único, se puede añadir una lista de errores de
            campo al propio <code>ApiErrorDTO</code>.</p>` }
  ]}
]},

/* =========================================================
   5. HATEOAS
   ========================================================= */
{ id:"c5", title:"HATEOAS: el nivel 3", sections:[

  { id:"s12", title:"Enlaces en la respuesta", steps:[
    { t:"La idea", view:"teoria", tree:2,
      q:{q:"Si el servidor cambia /ws/clientes/1/cuentas por /ws/cuentas?cliente=1, ¿qué le pasa a un cliente de nivel 2? ¿Y a uno de nivel 3?",
         a:"El de nivel 2 se rompe: tenía la URL escrita en su código. El de nivel 3 no se entera: lee el href que viene en la respuesta, y ese ya trae la ruta nueva."},
      n:"Cada respuesta debería incluir enlaces que le digan al cliente qué puede hacer a continuación. Así el cliente descubre las rutas en la respuesta en lugar de llevarlas escritas a fuego.",
      h:`<p>Tres ventajas, en orden de importancia:</p>
         <div class="cols3">
           <div class="box"><h4>Desacoplamiento</h4><p class="s">Las URL pueden cambiar en el servidor sin romper a los clientes.</p></div>
           <div class="box"><h4>Lógica en el servidor</h4><p class="s">El cliente no necesita reglas complejas: le dices qué puede hacer.</p></div>
           <div class="box"><h4>Autodocumentación</h4><p class="s">La propia respuesta enseña por dónde seguir.</p></div>
         </div>
         <p>Y hay algo más fino: <b>los enlaces pueden cambiar con el estado</b>. Un pedido sin pagar ofrece
            <code>pagar</code> y <code>cancelar</code>; una vez pagado, ofrece <code>reembolsar</code>. El cliente
            no necesita saber las reglas de negocio: le llegan como enlaces disponibles.</p>` },

    { t:"La dependencia", file:"pomVal", lines:[7,8,9,10,11], view:"split", side:"teoria", tree:2,
      n:"Para usarlo añadimos la dependencia spring boot starter hateoas.",
      h:`<p>Una dependencia y ya tienes <code>EntityModel</code>, <code>CollectionModel</code> y el constructor de
         enlaces.</p>
         <p class="note">Spring HATEOAS genera por defecto el formato <b>HAL</b>, donde los enlaces van bajo
            <code>_links</code> y las colecciones bajo <code>_embedded</code>.</p>` },

    { t:"EntityModel y linkTo(methodOn(...))", file:"Hateoas@1", lines:[12,13,15,17,18,19,21,22,23,25,26,27], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes/1", modo:"hateoas"}, tree:3,
      q:{q:"¿Por qué construir el enlace con linkTo(methodOn(...)) y no escribir la URL a mano?",
         a:"Porque linkTo lee el @GetMapping del método del controlador. Si mañana cambias la ruta en la anotación, el enlace se actualiza solo. Una URL escrita a mano se queda desfasada en silencio."},
      n:"Las entidades se quedan dentro, así que los controladores devuelven D T O. HATEOAS añade una capa más: el D T O se envuelve en un EntityModel, para un recurso único, o en un CollectionModel para una colección.",
      h:`<p>Dos piezas nuevas:</p>
         <dl>
           <dt>EntityModel.of(dto)</dt><dd>Envuelve el DTO para poder colgarle enlaces.</dd>
           <dt>linkTo(methodOn(Controlador.class).metodo(args))</dt>
             <dd>Construye la URL <b>leyéndola del propio controlador</b>, en lugar de escribirla a mano.</dd>
         </dl>
         <p>La relación se nombra con <code>withSelfRel()</code> para él mismo, o con
            <code>withRel("cuentas")</code> para las demás.</p>
         <p>Mira la respuesta del panel: el cliente ya no trae sus cuentas dentro, trae un enlace a ellas.
            Pulsa después sobre esa URL para seguir el enlace.</p>
         <p class="warn">Los nombres de las relaciones conviene que sean <b>cortos, en minúsculas y sin acentos</b>:
            <code>cuentas</code>, no <code>"Lista de Cuentas del Cliente"</code>. Van a acabar siendo claves de un
            JSON que consumirá otro programa.</p>` },

    { t:"CollectionModel", file:"Hateoas@2", lines:[5,6,7,8,9,10,11,12,13,14,16,17,19,20], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes", modo:"hateoas"}, tree:3,
      n:"Para la colección entera mapeamos cada D T O a un EntityModel con sus propios enlaces, envolvemos la lista en un CollectionModel y le añadimos un enlace a la propia lista.",
      h:`<p>El JSON resultante tiene dos niveles de enlaces:</p>
         <ul>
           <li>Dentro de <code>_embedded.clienteDTOList</code>, <b>cada cliente</b> con sus propios <code>_links</code>.</li>
           <li>Al final, los <code>_links</code> de <b>la colección</b>.</li>
         </ul>
         <p class="note">Ese <code>_embedded</code> con el nombre de la clase en plural es la convención de HAL.
            Se puede personalizar, pero por defecto Spring lo deduce del tipo.</p>` },

    { t:"El DTO adelgaza", file:"HateoasDTO", lines:[10,11,12,13,14,15,16,17,18], view:"split", side:"api",
      api:{m:"GET", u:"/ws/clientes/2", modo:"hateoas"}, tree:3,
      n:"Y esto implica modificar los D T O: en lugar de tener una lista de direcciones o de cuentas, tendremos un enlace al recurso que se traerá cada lista.",
      h:`<p>La consecuencia práctica de HATEOAS: <b>las colecciones salen del DTO</b>.</p>
         <div class="cols">
           <div class="box"><h4>Nivel 2</h4><p class="s">Una petición trae el cliente y <b>todas</b> sus cuentas, las necesites o no.</p></div>
           <div class="box ok"><h4>Nivel 3</h4><p class="s">Una petición trae el cliente y un enlace. Pides las cuentas <b>solo si las necesitas</b>.</p></div>
         </div>
         <p>Es el mismo razonamiento que el <code>LAZY</code> de la unidad anterior, pero a nivel de API: no traigas
            lo que no te han pedido.</p>` },

    { t:"Sigue los enlaces tú mismo", view:"api", api:{m:"GET", u:"/ws/clientes/1/cuentas", modo:"hateoas"}, tree:3,
      n:"Y aquí está la gracia del asunto. Hemos llegado a las cuentas del cliente uno sin conocer de antemano esta dirección: la hemos leído del enlace que venía en la respuesta anterior. Eso es HATEOAS.",
      h:`<p>Has navegado la API como se navega una web: pulsando enlaces.</p>
         <p>Vuelve a <code>/ws/clientes/1</code>, copia el <code>href</code> de <code>direcciones</code> y pégalo en
            la barra. Ningún paso ha requerido que conocieras la estructura de URL de antemano.</p>
         <p class="note">Construir arquitecturas sobre el estilo REST no es sencillo y hay que ir paso a paso. La
            mayoría de las APIs del mundo real se quedan en el nivel 2 y están perfectamente bien. Conocer el nivel 3
            te sirve para saber qué estás dejando sobre la mesa.</p>` },

    { t:"Fin de la unidad", view:"teoria", tree:3,
      n:"Y con esto terminamos la unidad ocho. Has visto los niveles de madurez de REST, los métodos HTTP, las anotaciones de Spring, la conversión a JSON con Jackson, las cuatro operaciones, la paginación, la gestión centralizada de errores, la validación y HATEOAS. Enhorabuena.",
      h:`<h4>La escalera, ya completa</h4>
         <p>Empezamos con el mapa de los cuatro niveles de Richardson y hemos ido subiéndolos
            uno a uno. Esto es lo que te llevas de cada escalón:</p>
         <div class="escalera">
           <div class="esc n0"><span class="num">0</span>
             <div><b>El pantano del POX</b>
               <em>De dónde veníamos. Un punto de acceso para todo y operaciones con nombre inventado.</em>
               <code>el punto de partida, no el destino</code></div></div>
           <div class="esc n1"><span class="num">1</span>
             <div><b>Recursos</b>
               <em>Cada cosa del dominio tiene su URL. Lo conseguimos con el controlador,
                   el prefijo <code>/ws</code> y rutas como <code>/clientes/{id}/cuentas</code>.</em>
               <code>@RestController · @RequestMapping("/ws")</code></div></div>
           <div class="esc n2"><span class="num">2</span>
             <div><b>Verbos y códigos de estado</b>
               <em>Donde hemos pasado casi todo el tema: los cuatro verbos, la paginación,
                   los errores centralizados y la validación, cada uno con su código.</em>
               <code>@GetMapping · ResponseEntity · 200 · 201 · 400 · 404 · 409</code></div></div>
           <div class="esc n3"><span class="num">3</span>
             <div><b>HATEOAS</b>
               <em>La respuesta trae los enlaces a lo que el cliente puede hacer después,
                   así que deja de construir URL a mano.</em>
               <code>EntityModel · CollectionModel · linkTo(methodOn(...))</code></div></div>
         </div>
         <p class="note">Si te quedas en el <b>nivel 2</b> habrás hecho lo que hace la mayoría del
            software profesional, y estará bien hecho. El nivel 3 es el que te permite cambiar las
            rutas del servidor sin romper a nadie.</p>
         <h4>Lo que has recorrido</h4>
         <ul>
           <li>Los <b>niveles 0 a 3</b> de madurez de REST.</li>
           <li>Los <b>métodos HTTP</b>, los códigos de estado y los tipos MIME.</li>
           <li><code>@RestController</code>, <code>@RequestMapping</code> y las anotaciones de cada verbo.</li>
           <li><b>Jackson</b> y las referencias circulares: <code>@JsonManagedReference</code>, <code>@JsonBackReference</code>, <code>@JsonIgnore</code>.</li>
           <li><b>GET</b>, <b>POST</b>, <b>PUT</b> y <b>DELETE</b> con <code>ResponseEntity</code>.</li>
           <li><b>Paginación</b> con <code>Page</code> y <code>Pageable</code>.</li>
           <li><b>Errores centralizados</b> con <code>@RestControllerAdvice</code> y un formato único.</li>
           <li><b>Validación</b> con Bean Validation y <code>@Valid</code>.</li>
           <li><b>HATEOAS</b> con <code>EntityModel</code>, <code>CollectionModel</code> y <code>linkTo(methodOn(...))</code>.</li>
         </ul>
         <p class="note">La regla que recorre toda la unidad: <b>la URI dice sobre qué actúas, el verbo dice qué
            haces y el código de estado dice cómo ha ido.</b> Si las tres cosas son coherentes, tu API se entiende
            sin documentación.</p>` }
  ]}
]}

];

/* ====================================================================
   EL HILO DE LOS NIVELES
   Cada paso sabe en qué escalón de la escalera de Richardson estamos.
   -1 = todavía no aplica (la introducción y el mapa).
   nvEntra: el paso en el que subimos de escalón; lleva una nota que
   recuerda qué acabamos de ganar.
   ==================================================================== */
(function(){
  const POR_TITULO = {
    "Una pregunta con muchas respuestas": -1,
    "Los cuatro niveles, de un vistazo":  -1,
    "Nivel 0: el caos":                    0,
    "Nivel 1: recursos":                   1,
    "Nivel 2: los verbos de HTTP":         2,
    "Seguros e idempotentes":              2,
    "Nivel 3: HATEOAS":                    3,
    "El JSON del nivel 3":                 3,
    "Códigos de estado":                   2,
    "Tipos MIME":                          2,
    "La misma información en XML":         2,
    "Creamos demo7":                       1,
    "Las anotaciones de cada verbo":       2,
    "La idea":                             3
  };
  const ENTRA = {
    "Creamos demo7":
      `Dejamos la teoría y empezamos a construir. Arrancamos en el <b>nivel 1</b>:
       lo primero es dar a cada cosa del dominio su propia dirección.`,
    "Las anotaciones de cada verbo":
      `Subimos al <b>nivel 2</b>. Ya teníamos recursos con su URL; a partir de aquí
       cada operación usa <b>el verbo de HTTP que le corresponde</b> y responde con
       <b>el código de estado adecuado</b>. En este escalón nos quedamos durante casi
       todo el resto del tema: es donde está la inmensa mayoría de los servicios reales.`,
    "La idea":
      `Último escalón. Todo lo anterior sigue en pie; el <b>nivel 3</b> solo añade una
       cosa: que la respuesta traiga <b>los enlaces</b> a lo que el cliente puede hacer
       a continuación, para que no tenga que construir las URL a mano.`
  };

  let actual = -1;
  (window.UNIT || []).forEach(c => c.sections.forEach(se => se.steps.forEach(st => {
    const n = POR_TITULO[st.t];
    if (n !== undefined) {
      if (n !== actual && ENTRA[st.t]) st.nvEntra = ENTRA[st.t];
      actual = n;
    }
    if (st.nv === undefined) st.nv = actual;
  })));

  window.NIVELES = [
    { n:0, t:"El pantano del POX",  d:"Un punto de acceso y un verbo para todo" },
    { n:1, t:"Recursos",            d:"Cada cosa del dominio, con su propia URL" },
    { n:2, t:"Verbos HTTP",         d:"El verbo dice qué haces; el código, cómo ha ido" },
    { n:3, t:"HATEOAS",             d:"La respuesta trae los enlaces a lo siguiente" }
  ];
})();
