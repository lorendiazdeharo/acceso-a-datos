/* ===========================================================
   Unidad 7 · Guion del tutorial
   Cada paso: t=título, n=narración (voz), h=explicación,
   file=id en CODE, lines=líneas a resaltar, view, db, col,
   log=consola, tree=estado del árbol del proyecto
   =========================================================== */

window.CAPS = {
 "jdbc-manual": "Inserción manual de un cliente con JDBC, sin JPA",
 "deps-wizard": "Dependencias del proyecto: Spring Data JPA, MySQL Driver y Spring Dev Tools",
 "tree-paquetes": "Paquetes copiados del proyecto anterior",
 "tree-templates": "Carpeta templates y application.properties copiados",
 "wb-users": "Users and Privileges: alta de usuariodemo",
 "wb-create-user": "CREATE USER para localhost y para remoto (%)",
 "wb-roles": "Administrative Roles: rol DBA marcado",
 "wb-grants": "Sentencias GRANT de respaldo",
 "wb-schema": "Schema Editor: creación del esquema demospringboot",
 "wb-default-schema": "Set as Default Schema",
 "wb-create-table": "Create Table… sobre el esquema",
 "wb-tabla-clientes": "Estructura de la tabla clientes",
 "wb-tabla-recomendaciones": "Estructura de la tabla recomendaciones",
 "er-1a1": "Diagrama E-R: Cliente y Recomendacion",
 "wb-fk-recomendaciones": "Pestaña Foreign Keys: clave ajena idcliente",
 "wb-indice-unico": "Pestaña Indexes: índice único sobre idcliente",
 "wb-abrir-script": "Abrir un fichero de script en el editor",
 "wb-script-clientes": "datosClientes.sql cargado y listo para ejecutar",
 "sts-errores": "Errores en ClienteServiceImpl.java tras cambiar el repositorio",
 "app-lista": "Mantenimiento de clientes",
 "app-ver": "Visualizar el cliente con id 3",
 "app-nuevo": "Formulario de nuevo cliente",
 "app-tras-crear": "La lista tras crear el cliente",
 "app-tras-borrar": "La lista tras eliminar un cliente",
 "er-completo": "Diagrama entidad-relación completo",
 "wb-tabla-cuentas": "Estructura de la tabla cuentas",
 "wb-fk-cuentas": "Clave ajena de cuentas hacia clientes",
 "wb-datos-cuentas": "La tabla cuentas poblada",
 "app-clientes-cuentas": "La lista de clientes con el enlace a Cuentas",
 "app-cuentas": "Mantenimiento de cuentas de un cliente",
 "nn-fk": "Una clave ajena no basta para N a N",
 "nn-cruce": "Muchos registros de A con muchos de B",
 "nn-union": "La tabla de unión resuelve la relación",
 "wb-tabla-direcciones": "Estructura de la tabla direcciones",
 "wb-tabla-cd": "Estructura de la tabla clientesdirecciones",
 "wb-fk-cd": "Claves ajenas de clientesdirecciones",
 "wb-fk-cd2": "Detalle de las claves ajenas",
 "wb-datos-direcciones": "La tabla direcciones poblada",
 "wb-datos-cd": "La tabla clientesdirecciones poblada",
 "app-clientes-dir": "La lista de clientes con el enlace a Direcciones",
 "app-direcciones": "Direcciones del cliente Hunter Frederick",
 "app-nueva-dir": "Formulario de nueva dirección",
 "app-dir-creada": "La dirección recién creada aparece en la lista",
 "wb-cd-tras-alta": "clientesdirecciones tras el alta",
 "log-hibernate": "El log de Hibernate en el IDE",
 "app-nueva-dir2": "Nueva dirección para otro cliente",
 "app-direcciones2": "Direcciones del cliente Brielle Howard",
 "wb-cd-tras-alta2": "clientesdirecciones tras el segundo alta",
 "log-hibernate2": "Log de Hibernate mapeando la entidad del medio",
 "er-nn": "Diagrama de la relación N a N",
 "er-fechas": "El diagrama con fechaNacimiento y fechaAlta",
 "wb-alter-fechaalta": "Añadimos la columna fechaalta",
 "wb-fechaalta-vacia": "La columna fechaalta recién creada, vacía",
 "wb-fechaalta-llena": "Tras el UPDATE con now()",
 "wb-fechanacimiento": "La columna fechanacimiento en clientes",
 "app-lista-fecha": "La lista de clientes con la fecha de nacimiento",
 "app-actualizar-fecha": "Selector de fecha al actualizar un cliente",
 "app-dir-fecha": "Direcciones con su fecha de alta"
};

/* estados del Package Explorer */
window.TREES = {
 "0": [
  "com.example.demo|Demo5Application.java:J",
  "com.example.demo.model.dto|ClienteDTO.java:J|RecomendacionDTO.java:J",
  "com.example.demo.repository.dao|ClienteRepository.java:I|ClienteRepositoryImpl.java:J",
  "com.example.demo.repository.entity|Cliente.java:J|Recomendacion.java:J",
  "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J",
  "com.example.demo.web.controller|ClienteController.java:J|IndexController.java:J"
 ],
 "1": [
  "com.example.demo|Demo6Application.java:J",
  "com.example.demo.model.dto|ClienteDTO.java:J|RecomendacionDTO.java:J",
  "com.example.demo.repository.dao|ClienteRepository.java:I|RecomendacionRepository.java:I",
  "com.example.demo.repository.entity|Cliente.java:J|Recomendacion.java:J",
  "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J",
  "com.example.demo.web.controller|ClienteController.java:J|IndexController.java:J"
 ],
 "2": [
  "com.example.demo|Demo6Application.java:J",
  "com.example.demo.model.dto|ClienteDTO.java:J|CuentaDTO.java:J|RecomendacionDTO.java:J",
  "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|RecomendacionRepository.java:I",
  "com.example.demo.repository.entity|Cliente.java:J|Cuenta.java:J|Recomendacion.java:J",
  "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J",
  "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J"
 ],
 "3": [
  "com.example.demo|Demo6Application.java:J",
  "com.example.demo.model.dto|ClienteDTO.java:J|CuentaDTO.java:J|DireccionDTO.java:J|RecomendacionDTO.java:J",
  "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|DireccionRepository.java:I|RecomendacionRepository.java:I",
  "com.example.demo.repository.entity|Cliente.java:J|Cuenta.java:J|Direccion.java:J|Recomendacion.java:J",
  "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J|DireccionService.java:I|DireccionServiceImpl.java:J",
  "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J"
 ],
 "4": [
  "com.example.demo|Demo6Application.java:J",
  "com.example.demo.model.dto|ClienteDTO.java:J|ClienteDireccionDTO.java:J|CuentaDTO.java:J|DireccionDTO.java:J|RecomendacionDTO.java:J",
  "com.example.demo.repository.dao|ClienteRepository.java:I|CuentaRepository.java:I|CustomCuentaRepository.java:I|CustomCuentaRepositoryImpl.java:J|DireccionRepository.java:I|RecomendacionRepository.java:I",
  "com.example.demo.repository.entity|Cliente.java:J|ClienteDireccion.java:J|Cuenta.java:J|Direccion.java:J|Recomendacion.java:J",
  "com.example.demo.service|ClienteService.java:I|ClienteServiceImpl.java:J|CuentaService.java:I|CuentaServiceImpl.java:J|DireccionService.java:I|DireccionServiceImpl.java:J",
  "com.example.demo.web.controller|ClienteController.java:J|CuentaController.java:J|IndexController.java:J"
 ]
};

window.TPL = {
 "0": [
  "index.html",
  "clientes.html",
  "clienteshow.html",
  "clienteform.html"
 ],
 "1": [
  "index.html",
  "clientes.html",
  "clienteshow.html",
  "clienteform.html"
 ],
 "2": [
  "index.html",
  "clientes.html",
  "clienteshow.html",
  "clienteform.html",
  "cuentas.html"
 ],
 "3": [
  "index.html",
  "clientes.html",
  "clienteshow.html",
  "clienteform.html",
  "cuentas.html",
  "direcciones.html"
 ],
 "4": [
  "index.html",
  "clientes.html",
  "clienteshow.html",
  "clienteform.html",
  "cuentas.html",
  "direcciones.html"
 ]
};

/* mapeo columna → líneas de código, por fichero mostrado */
window.MAPS = {
  "Cliente@1": { clientes:{
      id:[22,23,24], nif:[26,27], nombre:[29,30], apellidos:[32],
      claveseguridad:[34,35], email:[37] } },
  "Cliente@2": { clientes:{
      id:[25,26,27], nif:[29,30], nombre:[32,33], apellidos:[35],
      claveseguridad:[37,38], email:[40] } },
  "Recomendacion@1": { recomendaciones:{
      id:[21,22,23], observaciones:[25], idcliente:[27,28,29,30] } },
  "Cuenta@2": { cuentas:{
      id:[22,23,24], banco:[26], sucursal:[27], dc:[28],
      numerocuenta:[30,31], saldoactual:[33,34], idcliente:[36,37,38,39] } },
  "Direccion@1": { direcciones:{
      id:[22,23,24], descripcion:[26], pais:[27], cp:[28] } },
  "ClienteDireccion@1": { clientesdirecciones:{
      id:[19,20,21], idcliente:[23,24,25], iddireccion:[27,28,29] } }
};

window.UNIT = [

/* =========================================================
   1. EL DESFASE OBJETO-RELACIONAL
   ========================================================= */
{ id:"c1", title:"El desfase objeto-relacional", sections:[
  { id:"s1", title:"El problema de partida", steps:[
    { t:"Dos mundos que no encajan", q:{q:"¿Por qué no basta con guardar el objeto Java tal cual en la base de datos?", a:"Porque una tabla no sabe nada de herencia, de referencias entre objetos ni de colecciones. Solo entiende filas, columnas y claves. Alguien tiene que traducir entre las dos formas de pensar: o lo haces tú a mano, o lo hace un ORM."}, view:"teoria", tree:0,
      n:"MySQL es una base de datos relacional y Java es un lenguaje orientado a objetos. En MySQL tenemos la tabla clientes con sus filas y columnas. En Java tenemos la clase Cliente punto java con sus atributos y métodos. Son estructuras que no tienen nada que ver entre ellas.",
      h:`<p>Vamos a empezar a trabajar con nuestra aplicación Spring Boot sobre una base de datos: <b>MySQL</b>.</p>
         <p>El problema es que MySQL es una base de datos <b>relacional</b> y nosotros estamos programando en Java, un lenguaje <b>orientado a objetos</b>. En MySQL tenemos la tabla <code>clientes</code> con sus filas y columnas; en Java tenemos la clase <code>Cliente.java</code> con sus propiedades y métodos.</p>
         <div class="cols">
           <div class="box"><h4>En Java</h4><p>Objetos, herencia, referencias entre objetos, colecciones, encapsulación.</p></div>
           <div class="box"><h4>En MySQL</h4><p>Tablas, filas, columnas, claves primarias y ajenas, tipos SQL.</p></div>
         </div>
         <p class="warn">A esta falta de correspondencia se la conoce como <b>desfase objeto-relacional</b> (<i>object-relational impedance mismatch</i>).</p>` },

    { t:"Así era Cliente.java sin JPA",  img:["jdbc-manual"], file:"Cliente@0", lines:[10, 11, 12, 13, 14, 15, 16], view:"split", db:"clientes", tree:0,
      n:"En la unidad anterior la clase Cliente era un simple objeto Java con sus atributos. Para guardarla en la base de datos teníamos que ir leyendo atributo a atributo y escribirlos a mano en la sentencia de inserción. Y al revés para leerlos.",
      h:`<p>Fíjate en la clase de la unidad anterior y en la tabla de la derecha: cada atributo tiene que corresponderse con una columna.</p>
         <p>Sin un mapeador, el programador tiene que hacer <b>a mano</b>, mediante los <i>getters</i> y <i>setters</i>, la correspondencia entre cada atributo y cada campo — cada vez que lee o escribe un objeto.</p>` },

    { t:"La solución: un ORM", view:"teoria", tree:0,
      n:"La solución es usar un mapeo objeto relacional, un O R M, que automatice ese proceso. En Spring Boot usaremos J P A, con Hibernate como implementación.",
      h:`<p>Un <b>ORM</b> (<i>Object-Relational Mapping</i>) automatiza esa correspondencia. Nosotros declaramos, mediante anotaciones, qué clase va con qué tabla y qué atributo con qué columna; el framework genera el SQL.</p>
         <ul>
           <li><b>JPA</b> — la especificación (el estándar de Java).</li>
           <li><b>Hibernate</b> — la implementación que Spring Boot trae por defecto.</li>
           <li><b>Spring Data JPA</b> — la capa de Spring que nos ahorra escribir los repositorios.</li>
         </ul>
         <p>A partir de aquí, el SQL lo escribe Hibernate leyendo nuestras anotaciones.</p>` }
  ]}
]},

/* =========================================================
   2. COMENZANDO CON JPA
   ========================================================= */
{ id:"c2", title:"Comenzando con JPA", sections:[

  { id:"s2", title:"Configurando la aplicación", steps:[
    { t:"Creamos el proyecto demo6",  img:["deps-wizard"], view:"teoria", tree:0,
      n:"Creamos un proyecto nuevo llamado demo seis. A las dependencias que ya usábamos le añadimos Spring Data J P A, MySQL Driver y Spring Dev Tools.",
      h:`<p>En lugar de añadir las dependencias a mano, creamos un proyecto nuevo llamado <code>demo6</code> y copiamos a él las clases que ya teníamos.</p>
         <ol>
           <li>En el IDE: <b>File → New → Spring Starter Project</b>.</li>
           <li>Añadimos las dependencias de siempre <b>más</b>:
             <ul>
               <li><b>Spring Data JPA</b> (apartado <i>SQL</i>)</li>
               <li><b>MySQL Driver</b> (apartado <i>SQL</i>)</li>
               <li><b>Spring Dev Tools</b> (apartado <i>Developer Tools</i>)</li>
             </ul>
           </li>
         </ol>
         <p><b>Spring Dev Tools</b> reinicia la aplicación sola cada vez que cambias el código, así que no hace falta volver a desplegarla.</p>
         <p class="warn"><b>Comprueba la versión de Spring Boot: tiene que ser 3.</b> Toda esta unidad
            usa <code>jakarta.persistence</code>, que es el paquete de Jakarta EE 9 en adelante. Si el
            asistente te crea el proyecto con Spring Boot 2, esos <i>imports</i> no existirán y nada
            compilará. En la pantalla del asistente elige una versión <b>3.x</b>, o corrígela después
            en el <code>pom.xml</code>.</p>
         <pre class="mini">&lt;parent&gt;
    &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
    &lt;artifactId&gt;spring-boot-starter-parent&lt;/artifactId&gt;
    &lt;version&gt;3.3.4&lt;/version&gt;
&lt;/parent&gt;</pre>
         <p class="note">El proyecto de partida <code>demo5</code> venía con Spring Boot 2.7.5, así que
            <b>no basta con copiar su <code>pom.xml</code></b>: hay que partir del que genera el asistente
            para la versión 3 y añadirle las dependencias nuevas.</p>` },

    { t:"Las dependencias en pom.xml", file:"pom", lines:[22, 40, 34], view:"code", tree:0,
      n:"Si abrimos el fichero pom punto xml podemos comprobar que se han añadido las nuevas dependencias: spring boot starter data jpa y mysql connector jota.",
      h:`<p>Las dos dependencias clave son:</p>
         <ul>
           <li><code>spring-boot-starter-data-jpa</code> — arrastra JPA, Hibernate y Spring Data.</li>
           <li><code>mysql-connector-j</code> — el driver JDBC de MySQL (<i>scope runtime</i>).</li>
         </ul>
         <p><b>Spring Data JPA</b> es el módulo de Spring que facilita el acceso a datos: puede hablar con bases relacionales vía JPA o JDBC, con NoSQL como MongoDB o Neo4J, o incluso con directorios LDAP.</p>` },

    { t:"Copiamos lo que ya teníamos",  img:["tree-paquetes", "tree-templates"], view:"teoria", tree:0,
      n:"Copiamos al proyecto nuevo todos los paquetes del proyecto anterior menos com punto example punto demo, que es el que contiene la clase principal. También copiamos la carpeta templates entera, con index, clientes, clienteshow y clienteform, y el contenido de application punto properties.",
      h:`<ol>
          <li>Copiamos <b>todos los paquetes</b> del proyecto anterior (<code>model.dto</code>, <code>repository.dao</code>,
              <code>repository.entity</code>, <code>service</code> y <code>web.controller</code>) <b>menos</b>
              <code>com.example.demo</code>, que contiene la clase principal: en <code>demo5</code> se llama
              <code>Demo5Application</code> y en el proyecto nuevo ya existe <code>Demo6Application</code>.</li>
          <li>Copiamos el contenido de la carpeta <code>templates</code>.</li>
          <li>Copiamos el contenido de <code>application.properties</code>:
            <pre class="mini">aplicacion.nombre = Gesti\\u00f3n integral
asignatura = Servidor
server.port = 8888</pre></li>
         </ol>
         <p>Con esto ya tenemos la aplicación preparada para trabajar con JPA sobre MySQL.</p>` }
  ]},

  { id:"s3", title:"Definiendo la base de datos", steps:[
    { t:"Creamos el usuario usuariodemo",  img:["wb-users", "wb-create-user"], file:"sqlUsuario", lines:[2,3], view:"split", db:"none", wb:"users", tree:0,
      n:"En MySQL Workbench nos conectamos como root. Creamos un usuario llamado usuariodemo con su contraseña. Los usuarios se crean en la pestaña Administration, dentro de Management, en Users and Privileges. Importante: creamos el usuario tanto para local como para remoto.",
      h:`<p>Nos conectamos con el usuario <code>root</code> y creamos un usuario <code>usuariodemo</code> desde <b>Administration → Management → Users and Privileges</b>.</p>
         <p class="warn"><b>Novedad de la revisión 2.0.5:</b> creamos el usuario <b>tanto para local como para remoto</b> — es decir, <code>'usuariodemo'@'localhost'</code> y <code>'usuariodemo'@'%'</code>.</p>
         <p>Si desde la ventana gráfica da problemas (en macOS es habitual), lanzamos las sentencias directamente en una pestaña de <i>query</i> y pulsamos el rayo para ejecutarlas.</p>
         <p class="note">La contraseña es <code>Contrasenya01%</code>, la misma que luego escribirás en <code>application.properties</code>.</p>` },

    { t:"Le damos permisos",  img:["wb-roles", "wb-grants"], file:"sqlUsuario", lines:[6,7,8,9,11], view:"split", db:"none", wb:"roles", tree:0,
      n:"Con el usuario seleccionado nos vamos a la pestaña Administrative Roles y marcamos el rol D B A, que selecciona automáticamente todas las opciones. Pulsamos Apply. Si los permisos no se conceden bien desde la ventana, los damos con sentencias GRANT desde la consola.",
      h:`<p>En <b>Users and Privileges → Administrative Roles</b> marcamos el rol <b>DBA</b>, que selecciona todas las opciones, y pulsamos <b>Apply</b>.</p>
         <p class="warn"><b>También nuevo en 2.0.5:</b> si no se conceden bien los permisos desde la ventana, volvemos a la consola y lanzamos las sentencias <code>GRANT</code> del editor — una para <code>@'localhost'</code> y otra para <code>@'%'</code>.</p>
         <p class="note">Este curso no trata sobre seguridad de usuarios: simplemente creamos uno y le damos todos los permisos.</p>` },

    { t:"El esquema y las tablas",  img:["wb-schema", "wb-default-schema", "wb-create-table", "wb-tabla-clientes", "wb-tabla-recomendaciones", "er-1a1"], file:"sqlEsquema", lines:[1,2,3,7,8,9,10,11,12,13,14,15], view:"split", db:"clientes", tree:0,
      n:"Creamos un esquema llamado demospringboot y lo ponemos como esquema por defecto con Set as Default Schema. Dentro creamos la tabla clientes y la tabla recomendaciones.",
      h:`<p>Creamos el esquema <code>demospringboot</code> desde la pestaña <b>Schemas</b> y lo marcamos como esquema por defecto (<b>Set as Default Schema</b>).</p>
         <p>De todo el diagrama de la unidad anterior, para este primer ejemplo solo trabajamos con <b>clientes</b> y <b>recomendaciones</b>.</p>` },

    { t:"La clave ajena y el índice único",  img:["wb-fk-recomendaciones", "wb-indice-unico"], file:"sqlEsquema", lines:[17,18,19,20,21,22,23,24], view:"split", db:"recomendaciones", col:"idcliente", tree:0,
      n:"En la tabla recomendaciones añadimos una clave ajena hacia clientes, en la pestaña Foreign Keys. Además le creamos un índice único sobre la columna idcliente, de forma que solo pueda haber un registro por cada cliente. Así se cumple la relación uno a uno en la base de datos.",
      h:`<p>La relación 1 a 1 se construye con <b>dos piezas</b>:</p>
         <ol>
           <li>Una <b>clave ajena</b> <code>idcliente</code> en <code>recomendaciones</code> apuntando a <code>clientes.id</code> (pestaña <b>Foreign Keys</b>).</li>
           <li>Un <b>índice único</b> sobre <code>idcliente</code>.</li>
         </ol>
         <p class="warn">Sin el índice único tendrías una relación 1 a N: un cliente podría tener varias recomendaciones. El índice único es lo que convierte la relación en 1 a 1 <b>en la base de datos</b>.</p>` },

    { t:"Cargamos los datos de ejemplo",  img:["wb-abrir-script", "wb-script-clientes"], view:"split", db:"clientes", file:"sqlEsquema", lines:[], tree:0,
      n:"Cargamos los datos de ejemplo de los ficheros datosClientes punto sql y datosRecomendaciones punto sql. Desde una pestaña de query, pulsamos el icono de la carpeta, abrimos el fichero y ejecutamos con el rayo.",
      h:`<p>Desde una pestaña de <i>query</i>, icono de carpeta → abrimos <code>datosClientes.sql</code> → ejecutamos con el <b>rayo</b>.</p>
         <p class="warn">Asegúrate de <b>no tener ninguna línea seleccionada</b>: si hay selección, Workbench ejecuta solo lo seleccionado.</p>
         <p>Repetimos con <code>datosRecomendaciones.sql</code>. Ya tenemos datos en las dos tablas.</p>` }
  ]},

  { id:"s4", title:"Preparando la conexión", steps:[
    { t:"Los datos de conexión", file:"props", lines:[8,9,10,11], view:"split", db:"clientes", tree:0,
      n:"En application punto properties configuramos la conexión. El driver, la url con el servidor y el nombre del esquema, el usuario y la contraseña.",
      h:`<ul>
          <li><code>driver-class-name</code> — la librería que conecta Java con MySQL.</li>
          <li><code>url</code> — dónde está el servidor y qué esquema usamos.</li>
          <li><code>username</code> / <code>password</code> — el usuario que creamos antes.</li>
         </ul>
         <p class="note">Si la contraseña lleva caracteres raros, revisa que coincide exactamente con la que usaste en el <code>CREATE USER</code>.</p>` },

    { t:"La configuración de Hibernate", file:"props", lines:[16,17,18], view:"code", tree:0,
      n:"Luego configuramos Hibernate. El dialecto permite generar S Q L optimizado para MySQL. El parámetro ddl auto indica si Hibernate debe crear o actualizar el esquema solo: lo dejamos en none porque las tablas las creamos nosotros. Y show sql imprime en consola las sentencias que ejecuta.",
      h:`<ul>
          <li><code>hibernate.dialect</code> — permite a Hibernate generar SQL optimizado para un gestor concreto, acelerando el acceso.</li>
          <li><code>ddl-auto</code> — Hibernate puede generar o actualizar el esquema solo a partir de las entidades. Valores: <code>create</code>, <code>create-drop</code>, <code>update</code> y <code>none</code>. Usamos <b>none</b>: las tablas ya están creadas.</li>
          <li><code>show-sql</code> — imprime en consola el SQL ejecutado. Muy útil, aunque no muestra los parámetros.</li>
         </ul>
         <p>Las dos líneas comentadas del final (<code>logging.level.org.hibernate.SQL=DEBUG</code> y <code>...type=TRACE</code>) sí muestran los parámetros JDBC, pero generan muchísima salida. Por defecto las dejamos comentadas.</p>` }
  ]},

  { id:"s5", title:"Mapeando las entidades", steps:[
    { t:"@Entity y @Table", q:{q:"Si la clase se llamara Clientes en vez de Cliente, ¿haría falta @Table?", a:"No. @Table solo es necesaria cuando el nombre de la clase y el de la tabla no coinciden. Aun así conviene ponerla siempre: deja escrito a qué tabla vas, y te protege si mañana alguien renombra la clase."}, file:"Cliente@1", lines:[17,18,19], view:"split", db:"clientes", tree:0,
      n:"Empezamos a mapear la clase Cliente. La anotación @Entity indica que esta clase Java es una entidad a persistir. La anotación @Table indica el nombre de la tabla en la que se va a guardar. Es opcional si el nombre de la clase coincide con el de la tabla.",
      h:`<ul>
          <li><code>@Data</code> — es de <b>Lombok</b>, no de JPA: genera <i>getters</i>, <i>setters</i> y <code>toString()</code>.</li>
          <li><code>@Entity</code> — se aplica a la clase e indica que esta clase Java es una <b>entidad a persistir</b>.</li>
          <li><code>@Table(name="clientes")</code> — indica el nombre de la tabla donde se persistirá. <b>Es opcional</b> si el nombre de la clase coincide con el de la tabla.</li>
         </ul>
         <p>Pulsa una cabecera de columna en el panel de la derecha para ver con qué atributo está mapeada.</p>` },

    { t:"@Id y @GeneratedValue", file:"Cliente@1", lines:[22,23,24], view:"split", db:"clientes", col:"id", tree:0,
      n:"La anotación @Id indica que este atributo es la clave primaria. Y @GeneratedValue con la estrategia IDENTITY obliga a que el campo sea autoincremental. IDENTITY sirve para MySQL; para Oracle se usaría SEQUENCE.",
      h:`<ul>
          <li><code>@Id</code> — este atributo es la <b>clave primaria</b>.</li>
          <li><code>@GeneratedValue(strategy=GenerationType.IDENTITY)</code> — el campo es <b>autoincremental</b>.</li>
         </ul>
         <p>Hay varias estrategias; destacamos dos: <b>IDENTITY</b> para MySQL y <b>SEQUENCE</b> para Oracle.</p>` },

    { t:"@Column: cuándo hace falta", q:{q:"¿Qué buscaría Hibernate si quitaras la @Column de claveSeguridad?", a:"Una columna llamada clave_seguridad: por defecto convierte el camelCase a snake_case. Como en la base de datos la columna es claveseguridad, sin guion, no la encontraría y la aplicación fallaría al arrancar."}, file:"Cliente@1", lines:[34,35], view:"split", db:"clientes", col:"claveseguridad", tree:0,
      n:"La anotación @Column indica el nombre de la columna de la base de datos. Es opcional si el nombre del atributo Java coincide con el de la columna, como pasa con apellidos. Pero fíjate en clave seguridad: en Java es clave Seguridad con ese en mayúscula, y en la base de datos es todo en minúsculas. Aquí la anotación es imprescindible.",
      h:`<p><code>@Column(name="…")</code> indica el nombre de la columna. <b>Es opcional</b> si el nombre del atributo Java coincide con el de la columna.</p>
         <div class="cols">
           <div class="box ok"><h4>No hace falta</h4><p><code>apellidos</code> y <code>email</code>: el atributo se llama igual que la columna.</p></div>
           <div class="box bad"><h4>Sí hace falta</h4><p><code>claveSeguridad</code> ≠ <code>claveseguridad</code>. Sin la anotación, Hibernate buscaría una columna <code>clave_seguridad</code> y fallaría.</p></div>
         </div>
         <p class="note">Si la pones siempre, aunque coincidan, no pasa nada — y el código queda más explícito.</p>` },

    { t:"La entidad Recomendacion", file:"Recomendacion@1", lines:[27,28,29,30], view:"split", db:"recomendaciones", col:"idcliente", tree:1,
      n:"Mapeamos también la entidad Recomendacion. Aquí aparece la anotación @JoinColumn, que señala la columna que es clave ajena: idcliente. De momento solo la ponemos; las relaciones las explicaremos en el capítulo siguiente.",
      h:`<p>Mismo esquema: <code>@Entity</code>, <code>@Table</code>, <code>@Id</code>, <code>@GeneratedValue</code>.</p>
         <p>La novedad es el atributo <code>cliente</code>, que representa la relación. Lleva <code>@JoinColumn(name="idcliente")</code>, que señala <b>la columna que es clave ajena</b> en esta tabla.</p>
         <p class="note">De momento solo lo ponemos para tenerlo. En el capítulo siguiente explicamos a fondo las relaciones.</p>` }
  ]},

  { id:"s6", title:"Modificando los repositorios", steps:[
    { t:"El repositorio que teníamos", file:"ClienteRepository@0", lines:[9, 10, 11, 12], view:"code", tree:0,
      n:"Hasta ahora el repositorio era un array list estático. Teníamos una interfaz con las operaciones y una clase que las implementaba a mano.",
      h:`<p>Hasta ahora el origen de datos era un <code>ArrayList</code> estático. Teníamos esta interfaz y una clase
    <code>ClienteRepositoryImpl.java</code> que la implementaba: ábrela en el árbol y verás el bloque
    <code>static</code> que creaba a mano a Antonio López, Belén Cuenca, Juan Pérez, María Rodríguez y
    Juan Gómez-Jurado con sus recomendaciones.</p>
         <p>Ahora el origen tiene que ser la base de datos.</p>` },

    { t:"JpaRepository lo hace por nosotros", q:{q:"¿Dónde está el código de findAll(), save() o deleteById()?", a:"En ninguna clase tuya. Spring Data genera la implementación en tiempo de ejecución a partir de la interfaz. Por eso puedes borrar ClienteRepositoryImpl: ya no tiene nada que implementar."}, file:"ClienteRepository@1", lines:[9,10,11], view:"code", tree:1,
      n:"Spring Data tiene su propia interfaz, JpaRepository, que ya trae todas esas operaciones implementadas. Así que nos ahorramos la clase de implementación. Hay que indicarle la entidad y el tipo de su clave primaria.",
      h:`<p>Spring Data trae <code>JpaRepository</code> con todas esas operaciones <b>ya implementadas</b>. Solo hay que decirle la <b>entidad</b> y el <b>tipo de su clave primaria</b>: <code>JpaRepository&lt;Cliente, Long&gt;</code>.</p>
         <ul>
           <li><code>@Repository</code> — indica que gestiona operaciones de persistencia; va en la capa de persistencia.</li>
           <li><code>@Transactional</code> — se trabajará con transacciones.</li>
         </ul>
         <p class="warn">Borramos <code>ClienteRepositoryImpl.java</code>: ya no tiene sentido, todos los métodos están implementados.</p>
         <p class="note">Convención de nombres: nombre de la entidad + sufijo <b>Repository</b>.</p>` },

    { t:"Las opciones de @Transactional", view:"teoria", tree:1,
      n:"Por defecto, @Transactional trabaja con propagación required: si existe transacción la aprovecha, y si no la crea.",
      h:`<p>Según esté a nivel de clase o de método, <code>@Transactional</code> indica que se trabajará con transacciones. Por defecto usa <code>PROPAGATION_REQUIRED</code>.</p>
         <table class="tbl">
           <tr><th>Opción</th><th>Comportamiento</th></tr>
           <tr><td>PROPAGATION_REQUIRED</td><td>La que viene por defecto. Si existe transacción la aprovecha; si no, la crea.</td></tr>
           <tr><td>REQUIRES_NEW</td><td>Abre una transacción nueva y pone en suspenso la anterior.</td></tr>
           <tr><td>PROPAGATION_SUPPORTS</td><td>Si existe una transacción la aprovecha; si no, no crea ninguna.</td></tr>
           <tr><td>PROPAGATION_MANDATORY</td><td>Si no existe transacción abierta, lanza una excepción.</td></tr>
           <tr><td>PROPAGATION_NEVER</td><td>Si existe transacción abierta, lanza una excepción.</td></tr>
           <tr><td>PROPAGATION_NOT_SUPPORTED</td><td>Pone la transacción en suspenso; se reactiva al salir del método.</td></tr>
         </table>` },

    { t:"El repositorio de Recomendacion", file:"RecomendacionRepository@1", lines:[10,11,12], view:"code", tree:1,
      n:"Si tenemos repositorio para la entidad Cliente, también tenemos que definirlo para la entidad Recomendacion, siguiendo los mismos pasos.",
      h:`<p>Mismos pasos, cambiando la entidad y el tipo de la clave: <code>JpaRepository&lt;Recomendacion, Long&gt;</code>.</p>` },

    { t:"El error en ClienteServiceImpl: Optional",  img:["sts-errores"], file:"ClienteServiceImpl@1", lines:[51, 52, 53, 54, 55], view:"split", db:"clientes", tree:1,
      log:["err|ClienteServiceImpl.java: Type mismatch: cannot convert from Optional<Cliente> to Cliente",
           "err|The method findById(Long) in the type CrudRepository<Cliente,Long> is not applicable for the arguments (Cliente)"],
      n:"Al cambiar el repositorio aparecen errores en ClienteServiceImpl. El método findById ya no devuelve un Cliente, sino un Optional de Cliente. Y ya no recibe un Cliente como parámetro, sino un Long, que es el id.",
      h:`<p>Al cambiar el repositorio, <code>clienteRepository.findById(...)</code> cambia de firma:</p>
         <ul>
           <li>Recibe un <b>Long</b> (el id), no un <code>Cliente</code>.</li>
           <li>Devuelve un <b><code>Optional&lt;Cliente&gt;</code></b>, no un <code>Cliente</code>.</li>
         </ul>
         <p><b>Optional</b> aparece en Java 8 para eliminar los errores por <code>null</code>: expresa que un método <i>puede</i> no devolver valor, y nos obliga a controlarlo.</p>
         <ul>
           <li><code>isPresent()</code> — devuelve <code>true</code> si hay valor.</li>
           <li><code>get()</code> — retorna el valor.</li>
           <li><code>orElse(x)</code> — retorna <code>x</code> si no hay valor.</li>
         </ul>` },

    { t:"El id oculto de la recomendación", file:"clienteform@2", lines:[50, 51], view:"split", db:"recomendaciones", tree:1,
      n:"Si probamos ahora, la aplicación funciona pero no podemos dar de alta ni modificar clientes. Al recoger el cliente en el post también recoge la recomendación, pero no tenemos su id. Por eso añadimos a la vista un campo oculto con el id de la recomendación.",
      h:`<p>La aplicación arranca, pero <b>no se pueden dar de alta ni modificar clientes</b>: al recoger el cliente en el <code>POST</code> también se recoge la recomendación, pero sin su <code>id</code>.</p>
         <p>La solución es añadir un campo oculto a <code>clienteform.html</code>:</p>
         <pre class="mini">&lt;input type="hidden" th:field="*{recomendacionDTO.id}"&gt;</pre>` }
  ]},

  { id:"s7", title:"Probando la aplicación", steps:[
    { t:"Arrancamos y vemos el SQL", run:true, view:"split", db:"clientes", file:"props", lines:[18], tree:1, panel:"console",
      log:["inf|HikariPool-1 - Starting...","inf|HikariPool-1 - Added connection com.mysql.cj.jdbc.ConnectionImpl@3f1a2b",
           "inf|HikariPool-1 - Start completed.","inf|HHH000204: Processing PersistenceUnitInfo [name: default]",
           "inf|Hibernate ORM core version 6.5.2.Final","",
           "sql|Hibernate: select c1_0.id,c1_0.apellidos,c1_0.claveseguridad,c1_0.email,c1_0.nif,c1_0.nombre from clientes c1_0",
           "inf|Tomcat started on port 8888 (http)","inf|Started Demo6Application in 2.841 seconds"],
      n:"Arrancamos la aplicación y visualizamos los clientes que tenemos en la base de datos. En la consola del IDE aparece la sentencia que ha generado Hibernate. Fíjate en que esa consulta no la hemos escrito nosotros: la ha deducido leyendo las anotaciones.",
      h:`<p>Botón derecho sobre el proyecto → <b>Run As → Spring Boot App</b>, y abrimos <code>http://localhost:8888/clientes</code>.</p>
         <p>En la <b>consola del IDE</b> aparece el <code>SELECT</code> que ha generado Hibernate. Nosotros no lo hemos escrito: lo ha deducido de <code>@Table</code> y <code>@Column</code>.</p>` },

    { t:"Alta, consulta y baja",  app:["app-lista", "app-ver", "app-nuevo", "app-tras-crear", "app-tras-borrar"], run:true, view:"browser", tree:1, file:"clienteform@2", lines:[],
      n:"Probamos la aplicación completa: listamos clientes, consultamos el cliente con id tres, creamos un cliente nuevo, volvemos a la lista y eliminamos un cliente.",
      h:`<p>Recorrido de prueba de los apuntes:</p>
         <ol>
           <li>Listamos los clientes de la base de datos.</li>
           <li>Visualizamos la información de <b>Vicente Mondragón</b>, con id 3.</li>
           <li>Creamos un cliente nuevo.</li>
           <li>Volvemos a la lista y comprobamos que aparece.</li>
           <li>Eliminamos un cliente y comprobamos que desaparece de la tabla.</li>
         </ol>
         <p class="note">Comprueba en Workbench que los cambios están realmente en MySQL.</p>` }
  ]}
]},

/* =========================================================
   3. MAPEANDO RELACIONES (1 de 2)
   ========================================================= */
{ id:"c3", title:"Mapeando relaciones (1 de 2)", sections:[

  { id:"s8", title:"Introducción", steps:[
    { t:"Las tres relaciones",  img:["er-completo"], view:"teoria", tree:1,
      n:"Ahora toca construir la base de datos completa. Vamos a trabajar con tres tipos de relaciones: uno a uno, uno a muchos, y muchos a muchos.",
      h:`<p>Vamos a construir el diagrama completo de la unidad anterior. Trabajaremos con:</p>
         <div class="cols3">
           <div class="box"><h4>1 a 1</h4><p><code>clientes</code> ↔ <code>recomendaciones</code></p><p class="s">Clave ajena + índice único.</p></div>
           <div class="box"><h4>1 a N</h4><p><code>clientes</code> → <code>cuentas</code></p><p class="s">Clave ajena en el lado N.</p></div>
           <div class="box"><h4>N a N</h4><p><code>clientes</code> ↔ <code>direcciones</code></p><p class="s">Tabla intermedia.</p></div>
         </div>` }
  ]},

  { id:"s9", title:"Relaciones 1 a 1", steps:[
    { t:"El lado inverso: Cliente",  img:["er-1a1"], file:"Cliente@1", lines:[39,40,41], view:"split", db:"recomendaciones", tree:1,
      n:"La relación uno a uno se da entre clientes y recomendaciones, mediante la clave ajena idcliente. La clase Cliente conoce a Recomendacion y viceversa: es una relación bidireccional, así podemos navegar de una entidad a otra.",
      h:`<p>Relación <b>bidireccional</b>: cada clase conoce a la otra. En <code>Cliente</code> ponemos <code>@OneToOne</code> con estos parámetros:</p>
         <dl>
           <dt>fetch</dt><dd>Cómo se recupera la información. <b>LAZY</b> (carga retardada) o <b>EAGER</b> (carga inmediata).</dd>
           <dt>cascade</dt><dd>Operaciones que se propagan a la entidad relacionada. Usamos <code>ALL</code>: si se guarda o borra el cliente, se guarda o borra su recomendación. Valores posibles: <code>persist</code>, <code>merge</code>, <code>save-update</code>, <code>delete</code>, <code>lock</code>, <code>refresh</code>, <code>evict</code>, <code>replicate</code>, <code>all</code>, <code>none</code>.</dd>
           <dt>orphanRemoval</dt><dd>Si se borra el <code>Cliente</code>, se elimina la <code>Recomendacion</code> para que no quede huérfana. Por defecto <code>false</code>; lo ponemos a <code>true</code>.</dd>
           <dt>mappedBy</dt><dd>Nombre del atributo que representa al contenedor (<code>Cliente</code>) dentro de la clase contenida (<code>Recomendacion</code>). Aquí: <code>"cliente"</code>.</dd>
         </dl>
         <p class="note"><code>@ToString.Exclude</code> evita que el <code>toString()</code> de Lombok entre en un bucle infinito entre las dos clases.</p>` },

    { t:"El lado propietario: Recomendacion", q:{q:"¿Cómo sé cuál de las dos entidades es la propietaria?", a:"Mira la base de datos, no el código: la propietaria es la que tiene la clave ajena en su tabla. Aquí idcliente está en recomendaciones, así que la propietaria es Recomendacion. Esa lleva @JoinColumn; la otra lleva mappedBy."}, file:"Recomendacion@1", lines:[27,28,29,30], view:"split", db:"recomendaciones", col:"idcliente", tree:1,
      n:"En una relación bidireccional ponemos @OneToOne en las dos entidades, pero solo una es la propietaria de la relación. Muy a menudo la propietaria es la entidad secundaria, que aquí es Recomendacion. El propietario es el que lleva la anotación @JoinColumn, y el lado inverso es el que lleva mappedBy.",
      h:`<p class="warn"><b>La regla de oro:</b> el <b>propietario</b> de la relación lleva <code>@JoinColumn</code> (es el que tiene la clave ajena en su tabla). El <b>lado inverso</b> lleva <code>mappedBy</code>.</p>
         <p>Aquí la propietaria es <code>Recomendacion</code>, porque <code>idcliente</code> está en la tabla <code>recomendaciones</code>.</p>
         <dl>
           <dt>fetch = EAGER</dt><dd>En este lado sí cargamos de inmediato.</dd>
           <dt>optional = false</dt><dd>La relación no puede ser nula. Así Hibernate no tiene que comprobar su existencia y la relación <i>puede</i> obtenerse de forma Lazy. <b>Solo funciona en el extremo que tiene la clave ajena</b>, es decir, donde no hay <code>mappedBy</code>.</dd>
         </dl>
         <p>A partir de aquí implementaremos <code>equals()</code> y <code>hashCode()</code> en todas las entidades, y pondremos <code>@ToString.Exclude</code> en los atributos de relación.</p>` },

    { t:"@ToString.Exclude y el bucle infinito", file:"Cliente@1", lines:[39,40,41,42], view:"split", db:"recomendaciones", tree:1,
      q:{q:"Si Cliente imprime su Recomendacion y Recomendacion imprime su Cliente, ¿qué pasa?",
         a:"Que cada uno llama al toString() del otro sin parar. La recursión no termina nunca y la aplicación muere con un StackOverflowError en cuanto haces un log o un System.out del objeto."},
      n:"Fíjate en la anotación @ToString.Exclude que acompaña a las dos relaciones. Lombok genera un método toString que imprime todos los atributos de la clase. Si Cliente imprime su Recomendacion, y Recomendacion a su vez imprime su Cliente, cada uno llama al otro sin parar: la aplicación muere con un desbordamiento de pila. Esta anotación rompe el ciclo dejando el atributo fuera del toString.",
      h:`<p><code>@Data</code>, de Lombok, genera un <code>toString()</code> que imprime <b>todos</b> los atributos de la clase. En una relación bidireccional eso es una trampa:</p>
         <pre class="mini">cliente.toString()
  -> imprime recomendacion
       -> recomendacion.toString()
            -> imprime cliente
                 -> cliente.toString()  ... y así sin fin</pre>
         <p class="warn">El resultado es un <code>StackOverflowError</code> la primera vez que registras el objeto en el log. No falla al compilar ni al arrancar: falla en ejecución, cuando menos lo esperas.</p>
         <p><code>@ToString.Exclude</code> deja ese atributo fuera del <code>toString()</code> generado y corta el ciclo. Por eso lo verás en <b>todos</b> los atributos de relación del resto de la unidad.</p>
         <p class="note">El mismo razonamiento se aplica a los DTO. Cuando más adelante conviertas entidades a DTO verás que tampoco se mapea la colección entera del otro lado, por la misma razón: una conversión que se llama a sí misma indefinidamente.</p>` },

    { t:"Probamos la relación 1 a 1", view:"browser", run:true, tree:1, app:["app-ver"], run:true,
      n:"Toca comprobar que funciona. Arrancamos la aplicación, abrimos la lista de clientes y entramos en uno. Fíjate en que el formulario muestra las observaciones de su recomendación sin que hayamos escrito ni una consulta: Hibernate ha seguido la relación por nosotros.",
      h:`<p>Arrancamos la aplicación y entramos a ver un cliente. El campo <b>Recomendación</b> aparece relleno.</p>
         <p>Es la primera prueba de que el mapeo funciona: nosotros solo hemos pedido el <code>Cliente</code> y el ORM ha traído su <code>Recomendacion</code> siguiendo la clave ajena.</p>
         <p class="note">Si en lugar de las observaciones ves un campo vacío, repasa dos cosas: que el <code>mappedBy</code> de <code>Cliente</code> apunte exactamente al nombre del atributo <code>cliente</code> de <code>Recomendacion</code>, y que la fila exista en la tabla <code>recomendaciones</code>.</p>` }
  ]},

  { id:"s10", title:"¿Lazy o Eager?", steps:[
    { t:"Para qué sirve Lazy", q:{q:"Si LAZY ahorra trabajo, ¿por qué no ponerlo todo en LAZY?", a:"Porque entonces cada acceso dispara una consulta nueva. Recorrer cien clientes y pedir las cuentas de cada uno son ciento una consultas en lugar de una: es el problema del N+1. Lo caro deja de ser cargar de más y pasa a ser ir y volver a la base de datos."}, view:"teoria", tree:1,
      n:"Lazy fetch tiene un cometido concreto. El coste de crear objetos puede ser inmenso si todas las relaciones dentro de una entidad se iniciaran en cascada desde el momento de crear la entidad contenedora. También es muy útil cuando la relación es con objetos de gran tamaño, como blobs y clobs.",
      h:`<p>El coste de crear objetos puede ser <b>inmenso</b> si todas las relaciones dentro de una entidad (relaciones que a su vez contienen sus propias relaciones, y así indefinidamente) se inicializaran en cascada desde el momento de crear la entidad contenedora.</p>
         <p>Lazy es especialmente útil con objetos de gran tamaño (<b>BLOB</b>s y <b>CLOB</b>s): se definen como Lazy y, si hacen falta, se acceden mediante lógica adicional.</p>
         <p class="warn">Marcarlo todo como <b>EAGER</b> y olvidarse es el <b>mal uso</b> de la arquitectura: inicializarás multitud de objetos a los que accederás en raras ocasiones, o nunca.</p>` },

    { t:"Pero tampoco todo Lazy", view:"teoria", tree:1,
      n:"Cuidado, porque marcar toda relación como lazy es un pecado distinto pero igual de grave: cada acceso conlleva una nueva petición a la base de datos, y volvemos a tener problemas de agotamiento de recursos. La solución, como casi siempre, está en el equilibrio.",
      h:`<p>Si ninguna relación está inicializada, <b>cada acceso</b> conlleva el coste extra de una nueva petición a base de datos — y volvemos a los problemas de agotamiento de recursos.</p>
         <p>La solución está en el <b>equilibrio</b>: determinar qué componentes deben ser Lazy y cuáles Eager. No se puede decidir con exactitud al iniciar el desarrollo; se va afinando durante la vida de la aplicación.</p>
         <h4>Valores por defecto en Hibernate</h4>
         <table class="tbl">
           <tr><th>Relación</th><th>Por defecto</th></tr>
           <tr><td>@OneToMany</td><td>LAZY</td></tr>
           <tr><td>@ManyToOne</td><td>EAGER</td></tr>
           <tr><td>@ManyToMany</td><td>LAZY</td></tr>
           <tr><td>@OneToOne</td><td>EAGER</td></tr>
         </table>` }
  ]},

  { id:"s11", title:"Relaciones 1 a N", steps:[
    { t:"La tabla cuentas",  img:["wb-tabla-cuentas", "wb-fk-cuentas", "wb-datos-cuentas"], file:"sqlCuentas", lines:[1,2,3,4,5,6,7,8,9,10,11,12], view:"split", db:"cuentas", col:"idcliente", tree:1,
      n:"Nos centramos en la relación entre Cliente y Cuenta. Lo primero es crear la estructura en la base de datos: abrimos Workbench, nos conectamos como usuariodemo y creamos la tabla cuentas, con su clave ajena hacia clientes sobre la columna idcliente. Después la poblamos con el fichero datosCuentas punto sql.",
      h:`<ol>
          <li>Abrimos MySQL Workbench y nos conectamos con <b>usuariodemo</b>.</li>
          <li>Creamos la tabla <code>cuentas</code>.</li>
          <li><b>No olvides</b> crear la clave ajena a <code>clientes</code> sobre la columna <code>idcliente</code>.</li>
          <li>Poblamos con <code>datosCuentas.sql</code>.</li>
         </ol>
         <p class="note">Aquí <b>no</b> ponemos índice único sobre <code>idcliente</code>: queremos que un cliente pueda tener varias cuentas.</p>` },

    { t:"Qué es una relación 1 a N", view:"teoria", tree:1,
      n:"En las relaciones uno a muchos, un objeto de la entidad A está relacionado con muchos objetos de la entidad B. Si la relación es unidireccional, solo A tiene referencia a los objetos de tipo B, mediante una colección: un List o un Set. Un cliente puede tener muchas cuentas: el cliente es el lado uno, y las cuentas el lado muchos.",
      h:`<p>Un objeto de la entidad <b>A</b> (el lado <i>uno</i>) está relacionado con muchos objetos de la entidad <b>B</b> (el lado <i>muchos</i>), representados por una colección (<code>List</code> o <code>Set</code>).</p>
         <p>Si queremos saber desde <code>Cuenta</code> quién es su propietario, hay que añadir un mapeo <b>bidireccional</b>:</p>
         <div class="cols">
           <div class="box"><h4>Cliente (lado 1)</h4><p><code>@OneToMany</code> → <code>List&lt;Cuenta&gt;</code></p></div>
           <div class="box"><h4>Cuenta (lado N)</h4><p><code>@ManyToOne</code> → <code>Cliente</code></p></div>
         </div>
         <p class="warn">Si quitáramos una de las dos anotaciones, se convertiría en una relación unidireccional. En este tipo de casos tiene mucho más sentido la bidireccional.</p>` },

    { t:"La entidad Cuenta", file:"Cuenta@1", lines:[13,14,15,18,19,20,26,27,29,30], view:"split", db:"cuentas", tree:2,
      n:"Creamos la clase Cuenta punto java en el paquete entity y definimos la entidad. De momento sin la relación. Fíjate otra vez en numerocuenta y saldoactual: nombres distintos en Java y en la base de datos, así que llevan @Column.",
      h:`<p>Creamos <code>Cuenta.java</code> en <code>com.example.demo.repository.entity</code>.</p>
         <p>De momento sin la relación. Los atributos <code>banco</code>, <code>sucursal</code> y <code>dc</code> no necesitan <code>@Column</code>; <code>numeroCuenta</code> y <code>saldoActual</code> sí, porque en la base de datos son <code>numerocuenta</code> y <code>saldoactual</code>.</p>` },

    { t:"@OneToMany en Cliente", q:{q:"¿Qué pasa si olvidas inicializar la lista en el constructor?", a:"Que listaCuentas vale null, y la primera vez que hagas getListaCuentas().add(...) te saltará un NullPointerException. Por eso el constructor crea la colección vacía."}, file:"Cliente@2", lines:[47,48,49], view:"split", db:"cuentas", col:"idcliente", tree:2,
      n:"Ahora nos vamos a Cliente y definimos la colección de cuentas con la anotación @OneToMany. Los parámetros: fetch en lazy, cascade all, y mappedBy igual a cliente, que es el nombre del atributo en la clase hija.",
      h:`<p>En <code>Cliente</code> declaramos <code>private List&lt;Cuenta&gt; listaCuentas;</code> con <code>@OneToMany</code>:</p>
         <dl>
           <dt>fetch = LAZY</dt><dd>No cargamos las cuentas hasta que se accedan.</dd>
           <dt>cascade = ALL</dt><dd>Las operaciones se propagan a las cuentas.</dd>
           <dt>mappedBy = "cliente"</dt><dd>Nombre del atributo que representa al cliente <b>en la clase hija</b>, <code>Cuenta</code>.</dd>
         </dl>
         <p class="warn">Importante: modificamos el <b>constructor</b> para inicializar la lista con <code>new ArrayList&lt;Cuenta&gt;()</code>. Si no, tendrás un <code>NullPointerException</code> la primera vez que añadas una cuenta.</p>` },

    { t:"@ManyToOne en Cuenta", file:"Cuenta@2", lines:[36,37,38,39], view:"split", db:"cuentas", col:"idcliente", tree:2,
      n:"Y en la clase Cuenta definimos la relación de muchos a uno con @ManyToOne y @JoinColumn, indicando la columna idcliente. Como siempre, el lado que lleva la clave ajena es el propietario de la relación.",
      h:`<p><code>Cuenta</code> es el <b>lado propietario</b>: su tabla tiene la clave ajena <code>idcliente</code>, así que lleva <code>@JoinColumn</code>.</p>
         <p>Observa la simetría con la relación 1 a 1: el propietario siempre lleva <code>@JoinColumn</code>, el lado inverso siempre lleva <code>mappedBy</code>.</p>` },

    { t:"El controlador de cuentas", file:"CuentaController@1", lines:[29,30,34,35,36,37,39,40,42,43,44], view:"code", tree:2,
      n:"Creamos el controlador de cuentas. El método findAllByCliente mapea la url barra clientes, id del cliente, barra cuentas. Obtenemos el cliente, obtenemos su lista de cuentas y las pasamos a la vista mediante un ModelAndView.",
      h:`<p><code>findAllByCliente</code> mapea la URL <code>/clientes/{idCliente}/cuentas</code>:</p>
         <ol>
           <li>Recibe el <code>id</code> del cliente por <code>@PathVariable</code>.</li>
           <li>Obtiene el cliente (<code>ClienteDTO</code>) para mostrar sus datos.</li>
           <li>Con ese DTO obtiene la lista de cuentas vía <code>CuentaService</code>.</li>
           <li>Crea un <code>ModelAndView</code> con ambos objetos y devuelve la vista <code>cuentas</code>.</li>
         </ol>` },

    { t:"El repositorio con @Query nativa", file:"CuentaRepository@1", lines:[13,14,15,17,18], view:"split", db:"cuentas", tree:2,
      n:"En el repositorio de cuentas definimos un método propio con la anotación @Query. De momento usamos una consulta S Q L nativa sobre la tabla cuentas, filtrando por idcliente. El parámetro se indica con interrogación uno.",
      h:`<p>Definimos un método propio con <code>@Query</code> y <code>nativeQuery = true</code> (SQL de MySQL puro):</p>
         <pre class="mini">@Query(value = "SELECT * FROM cuentas WHERE idcliente = ?1", nativeQuery = true)
public List&lt;Cuenta&gt; findAllByCliente(Long idCliente);</pre>
         <p><code>?1</code> es el primer parámetro del método.</p>` },

    { t:"Parámetros con nombre", file:"CuentaRepository@2", lines:[23,24], view:"code", tree:2,
      n:"También se puede definir con parámetros con nombre, usando dos puntos i d c en la consulta y la anotación @Param en el argumento. Es más legible cuando hay varios parámetros.",
      h:`<p>Misma consulta, con <b>parámetro con nombre</b>:</p>
         <pre class="mini">@Query(value = "SELECT * FROM cuentas WHERE idcliente = :idc", nativeQuery = true)
public List&lt;Cuenta&gt; findAllByCliente(@Param("idc") Long idCliente);</pre>
         <p>Más legible en cuanto hay más de un parámetro.</p>` },

    { t:"La vista cuentas.html",  app:["app-clientes-cuentas", "app-cuentas"], run:true, file:"cuentasHtml", lines:[13,14,15,16,17,18,19,20], view:"browser", tree:2,
      n:"Y la vista recorre la lista de cuentas con th each, mostrando los datos de cada una. Ejecutamos el programa y vemos el resultado.",
      h:`<p>La vista recorre <code>listaCuentasDTO</code> con <code>th:each</code> y pinta una fila por cuenta.</p>
         <p>Ya solo queda ejecutar el programa: entramos en un cliente y pulsamos en sus cuentas.</p>` },

    { t:"Probamos la relación 1 a N", view:"browser", run:true, tree:2, app:["app-clientes-cuentas","app-cuentas"], run:true,
      q:{q:"Un cliente tiene varias cuentas. ¿Dónde está la clave ajena, en clientes o en cuentas?",
         a:"En cuentas. La clave ajena vive siempre en el lado N: cada fila de cuentas apunta a un cliente. Si estuviera en clientes solo podrías guardar una cuenta por cliente."},
      n:"Ejecutamos. En la lista de clientes aparece un enlace nuevo a sus cuentas, y al pulsarlo vemos todas las cuentas de ese cliente. Un cliente, varias cuentas: la relación uno a muchos ya está funcionando de extremo a extremo.",
      h:`<p>Dos pantallas: la lista de clientes con el enlace a <b>Cuentas</b>, y el listado de cuentas de un cliente concreto.</p>
         <p>Es el recorrido completo: el controlador recibe el <code>id</code>, el servicio pide las cuentas al repositorio, el repositorio ejecuta la consulta y la vista las pinta.</p>` }
  ]},

  { id:"s12", title:"Eliminando elementos hijos", steps:[
    { t:"Dos formas de borrar", q:{q:"Si borro la cuenta por su id sin tocar el cliente, ¿queda algo mal?", a:"En la base de datos, no: la fila desaparece. En memoria sí, porque el objeto Cliente que tengas cargado seguirá teniendo esa cuenta en su lista hasta que lo recargues. Por eso el método 2 desvincula los dos lados."}, view:"teoria", tree:2,
      n:"Para borrar una cuenta de un cliente hay dos caminos. El primero, más sencillo: borramos la cuenta directamente por su id, sin recuperar el cliente. El segundo: recuperamos el cliente y la cuenta, desvinculamos la cuenta del cliente, borramos la cuenta y salvamos los cambios del cliente.",
      h:`<p>Vamos a implementar los dos casos, aunque solo se puede usar uno a la vez. Por defecto usaremos el primero, que es más sencillo.</p>
         <div class="cols">
           <div class="box ok"><h4>Método 1 — directo</h4><p>Sin recuperar el objeto cliente, borramos la cuenta por id: <code>cuentaRepository.deleteById(id)</code>.</p><p class="s">Más sencillo. La relación en memoria del cliente no se actualiza, pero en base de datos queda correcto.</p></div>
           <div class="box"><h4>Método 2 — desvinculando</h4><p>Obtener cliente y cuenta → quitar la cuenta de <code>listaCuentas</code> → poner <code>cuenta.setCliente(null)</code> → borrar la cuenta → salvar el cliente.</p><p class="s">Más laborioso, pero deja el grafo de objetos coherente en memoria.</p></div>
         </div>` },

    { t:"La interfaz del servicio", file:"CuentaService@2", lines:[10,11,12], view:"code", tree:2,
      n:"La interfaz del servicio declara los dos métodos delete sobrecargados: uno que recibe solo la cuenta y otro que recibe la cuenta y el cliente.",
      h:`<p>Dos métodos <code>delete</code> sobrecargados, uno por cada estrategia.</p>` },

    { t:"La implementación de los dos métodos", file:"CuentaServiceImpl@2", lines:[42,43,44,45,46,47,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65], view:"split", db:"cuentas", tree:2,
      n:"Aquí tienes los dos. El método uno es una línea. El método dos recupera cliente y cuenta con Optional, comprueba que existen, quita la cuenta de la lista del cliente, rompe la referencia inversa poniendo el cliente a nulo, borra la cuenta y salva el cliente.",
      h:`<p class="warn">En el <b>método 2</b> hay que romper la referencia <b>por los dos lados</b>: quitar la cuenta de <code>listaCuentas</code> <i>y</i> poner <code>setCliente(null)</code>. Si solo haces una, Hibernate puede volver a persistir la relación al salvar.</p>` }
  ]},

  { id:"s13", title:"N a N sin mapear la entidad del medio", steps:[
    { t:"Por qué hace falta una tabla intermedia",  img:["nn-fk", "nn-cruce", "nn-union"], view:"teoria", tree:2,
      n:"En las relaciones muchos a muchos, muchos registros de la entidad A están relacionados con muchos registros de la entidad B. Esto no se puede conseguir con una simple clave ajena en una de las dos tablas. Por eso se utiliza una tercera tabla, conocida como tabla de join, de enlace o de unión.",
      h:`<p>Normalmente los registros se relacionan con una clave ajena de una tabla hacia el identificador de otra. Pero en N a N, el registro 1 de A puede relacionarse con los registros 1, 3 y 5 de B <i>y además</i> el registro 3 de B puede estar relacionado con los registros 1, 2 y 4 de A.</p>
         <p class="warn">Esto <b>no</b> se logra con claves ajenas en las tablas de A y B. Se necesita una tercera tabla — <b>tabla de join</b>, de enlace o de unión — que solo guarda los identificadores de ambas tablas como claves ajenas.</p>
         <p>Afortunadamente, con Hibernate no tenemos que preocuparnos de esa tabla: el propio framework se encarga. Solo hay que hacer bien los mapeos.</p>` },

    { t:"Las tablas direcciones y clientesdirecciones",  img:["wb-tabla-direcciones", "wb-tabla-cd", "wb-fk-cd", "wb-fk-cd2", "wb-datos-direcciones", "wb-datos-cd"], file:"sqlDirecciones", lines:[1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18], view:"split", db:"clientesdirecciones", tree:2,
      n:"Creamos la tabla direcciones y la tabla clientesdirecciones, que es la que representa la relación N a N. Creamos las claves ajenas respecto a clientes y a direcciones, y poblamos las dos tablas con sus ficheros de datos.",
      h:`<ol>
           <li>Creamos <code>direcciones</code>.</li>
           <li>Creamos <code>clientesdirecciones</code>, que representa la relación N a N.</li>
           <li>Creamos las <b>dos claves ajenas</b>: a <code>clientes</code> y a <code>direcciones</code>.</li>
           <li>Poblamos con <code>datosDirecciones.sql</code> y <code>datosClientesDirecciones.sql</code>.</li>
         </ol>` },

    { t:"Dos soluciones posibles", view:"teoria", tree:2,
      n:"Existen dos formas de resolver esto. La opción A: convertir la relación muchos a muchos en dos relaciones uno a muchos, mapeando la entidad del medio. Es la solución obligatoria cuando la tabla intermedia tiene algún atributo más. La opción B: usar la anotación @ManyToMany, válida solo cuando no hay columnas extra. Empezamos por la B, que es la más corta, y después veremos la A.",
      h:`<div class="cols">
          <div class="box"><h4>A · Dos relaciones 1 a N</h4><p>Mapeando la entidad del medio. <b>Obligatorio</b> si la tabla intermedia tiene algún atributo más, aparte del id y las claves ajenas.</p><p class="s">Lo vemos en el apartado siguiente.</p></div>
          <div class="box ok"><h4>B · @ManyToMany</h4><p>Sin mapear la entidad del medio. Solo vale si la tabla intermedia <b>no</b> tiene columnas extra.</p><p class="s">Empezamos por esta, que es la más corta.</p></div>
         </div>
         <p class="note">Las dos resuelven el mismo problema. La diferencia está en si la tabla del medio guarda algo más que las dos claves ajenas: en cuanto guarda un dato propio (una fecha, una cantidad, un estado), la opción A deja de ser opcional.</p>` },

    { t:"@ManyToMany y @JoinTable",  app:["app-clientes-dir", "app-direcciones", "app-nueva-dir", "app-dir-creada"], run:true, file:"Cliente@3", lines:[54,55,56,57,58,59,60,61,62,63,64], view:"split", db:"clientesdirecciones", tree:3,
      n:"En Cliente ponemos @ManyToMany sobre el atributo lista direcciones, que es de tipo List. Va acompañado de la anotación @JoinTable, que define la estructura de la tabla intermedia.",
      h:`<p><code>@JoinTable</code> describe la tabla intermedia:</p>
         <dl>
           <dt>name</dt><dd>Nombre de la tabla de relación: <code>clientesdirecciones</code>.</dd>
           <dt>joinColumns</dt><dd>La clave ajena <b>hacia esta entidad</b> (<code>clientes</code>), usando la columna <code>idcliente</code>.</dd>
           <dt>inverseJoinColumns</dt><dd>La clave ajena <b>hacia la otra entidad</b> (<code>direcciones</code>), usando la columna <code>iddireccion</code>.</dd>
         </dl>
         <p class="note">Si alguna de las clases tuviera clave compuesta, habría que especificar aquí todas las columnas de la clave.</p>` },

    { t:"El lado inverso: Direccion", file:"Direccion@1", lines:[30,31,32,34,35,36,37], view:"split", db:"direcciones", tree:3,
      n:"Creamos la entidad Direccion. También lleva @ManyToMany sobre el atributo lista clientes, pero en este caso solo con cascade y con mappedBy, indicando que la relación está definida en el atributo lista direcciones de la clase Cliente.",
      h:`<p>En <code>Direccion</code> solo hace falta <code>@ManyToMany</code> con <code>cascade</code> y <code>mappedBy = "listaDirecciones"</code>: la relación ya está definida al otro lado.</p>
         <p class="warn">Fíjate de nuevo en el constructor: inicializa <code>listaClientes</code> con <code>new ArrayList&lt;Cliente&gt;()</code>.</p>` },

    { t:"El DTO de Direccion", file:"DireccionDTO@1", lines:[24,30,31,32,33,34,36], view:"code", tree:3,
      n:"En el D T O de Direccion hay un detalle importante. No tiene sentido mapear todos los clientes que tiene la dirección, porque al mapear cada cliente volveríamos a mapear sus direcciones, y así sucesivamente. Por eso solo añadimos el cliente que nos llega como parámetro.",
      h:`<p class="warn"><b>Referencias circulares.</b> Si al convertir una <code>Direccion</code> a DTO mapeáramos todos sus clientes, al mapear cada cliente volveríamos a mapear sus direcciones… y así indefinidamente, hasta un <code>StackOverflowError</code>.</p>
         <p>La solución de los apuntes: <code>convertToDTO</code> recibe también el <code>ClienteDTO</code> y añade <b>solo ese</b> a la lista.</p>` },

    { t:"Qué hace Hibernate por dentro",  img:["wb-cd-tras-alta", "log-hibernate"], view:"split", db:"clientesdirecciones", file:"Cliente@3", lines:[54,55,56], tree:3, panel:"console",
      log:["sql|Hibernate: select c1_0.id,c1_0.apellidos,c1_0.claveseguridad,c1_0.email,c1_0.nif,c1_0.nombre from clientes c1_0 where c1_0.id=?",
           "sql|Hibernate: select ld1_0.idcliente,ld1_1.id,ld1_1.cp,ld1_1.descripcion,ld1_1.pais from clientesdirecciones ld1_0 join direcciones ld1_1 on ld1_1.id=ld1_0.iddireccion where ld1_0.idcliente=?",
           "","inf|El JOIN con la tabla intermedia lo ha generado Hibernate a partir de @JoinTable."],
      q:{q:"¿Cuántas consultas crees que hará Hibernate para traer un cliente y sus direcciones?",
         a:"Dos: una para el cliente y otra, con un JOIN sobre la tabla intermedia, para sus direcciones. Ninguna de las dos la has escrito tú."},
      n:"Si seleccionamos el cliente con id cuatro, que es Hunter Frederick, y comprobamos el log de Hibernate en la consola, podemos ver que hace un select del cliente y después un join con la tabla intermedia para traer sus direcciones. Ese join lo ha generado a partir de la anotación @JoinTable.",
      h:`<p>Seleccionamos el cliente con id 4, <b>Hunter Frederick</b>, y miramos el log de Hibernate en la consola.</p>
         <p>Hace dos consultas: una para el cliente y otra con un <code>JOIN</code> sobre la tabla intermedia. Ese <code>JOIN</code> no lo hemos escrito: sale de <code>@JoinTable</code>.</p>` },

    { t:"Probamos la relación N a N", view:"browser", run:true, tree:3, app:["app-clientes-dir","app-direcciones","app-nueva-dir","app-dir-creada"], run:true,
      n:"Y lo probamos. La lista de clientes tiene ahora un enlace a Direcciones. Entramos en las direcciones de Hunter Frederick, creamos una nueva y comprobamos que aparece en su lista. Al guardar, Hibernate ha escrito dos cosas: la fila en direcciones y la fila que las relaciona en clientesdirecciones.",
      h:`<p>Cuatro pantallas: la lista con el enlace a <b>Direcciones</b>, las direcciones de un cliente, el formulario de alta y el resultado.</p>
         <p class="warn">Lo interesante está en el guardado. Tú solo añades una <code>Direccion</code> a la lista del cliente y salvas; Hibernate escribe <b>dos</b> filas: una en <code>direcciones</code> y otra en <code>clientesdirecciones</code>. Esa segunda tabla no aparece en ninguna parte de tu código Java.</p>` }
  ]},

  { id:"s14", title:"N a N mapeando la entidad del medio", steps:[
    { t:"Convertir N a N en dos 1 a N", view:"teoria", tree:3,
      n:"Existe otra forma de mapear las relaciones muchos a muchos: mapear la tabla que se crea en la base de datos para mantener la relación. Si la tabla no tiene ningún atributo extra no es necesario, pero en caso de que exista un atributo en medio de la relación es obligatorio hacerlo así.",
      h:`<p>Mapeamos la tabla intermedia como una entidad más. Al hacerlo, la relación N a N se transforma en <b>dos relaciones 1 a N</b>:</p>
         <div class="cols">
           <div class="box"><h4>Cliente → ClienteDireccion</h4><p>1 a N</p></div>
           <div class="box"><h4>Direccion → ClienteDireccion</h4><p>1 a N</p></div>
         </div>
         <p class="warn">Si la tabla intermedia tiene algún atributo propio, este mapeo <b>es obligatorio</b>.</p>` },

    { t:"La entidad ClienteDireccion",  img:["er-nn"], file:"ClienteDireccion@1", lines:[23,24,25,27,28,29], view:"split", db:"clientesdirecciones", tree:4,
      n:"Creamos la entidad ClienteDireccion, que mapea la tabla clientesdirecciones. Tiene dos relaciones de muchos a uno: una con Cliente y otra con Direccion, cada una con su @JoinColumn.",
      h:`<p>Dos <code>@ManyToOne</code>, uno hacia <code>Cliente</code> con <code>@JoinColumn(name="idcliente")</code> y otro hacia <code>Direccion</code> con <code>@JoinColumn(name="iddireccion")</code>.</p>` },

    { t:"equals() y hashCode() por los ids", q:{q:"¿Por qué comparar los ids y no los objetos completos?", a:"Porque comparar los objetos completos obliga a cargarlos. Con relaciones LAZY eso dispara consultas de más, y si el otro objeto todavía es un proxy sin inicializar puedes acabar en una excepción. Con los ids basta: dos filas con el mismo id son la misma fila."}, file:"ClienteDireccion@1", lines:[31,32,33,34,35,43,44,47,48,49], view:"code", tree:4,
      n:"Aquí hay un detalle importante. Generamos el equals y el hashCode seleccionando cliente y dirección, pero modificamos lo que genera automáticamente el IDE añadiéndoles el método getId, porque nos interesa comparar sus identificadores, no los objetos completos.",
      h:`<p>El IDE genera el <code>equals()</code> comparando los objetos <code>cliente</code> y <code>direccion</code> completos. Hay que <b>modificarlo a mano</b> para que compare sus <code>getId()</code>.</p>
         <pre class="mini">return Objects.equals(cliente.getId(), other.cliente.getId())
    && Objects.equals(direccion.getId(), other.direccion.getId());</pre>
         <p class="warn">Si comparas los objetos completos, con Lombok y relaciones Lazy acabas provocando cargas innecesarias o bucles.</p>` },

    { t:"Cliente con Set y LAZY obligatorio",  img:["wb-cd-tras-alta2", "log-hibernate2"], app:["app-nueva-dir2", "app-direcciones2"], run:true, file:"Cliente@4", lines:[69,70,71,72,73], view:"split", db:"clientesdirecciones", tree:4,
      n:"En Cliente sustituimos la anotación @ManyToMany por una @OneToMany hacia ClienteDireccion. Muy importante: en este caso la relación tiene que ir en lazy de manera obligatoria, porque la relación N a N sobrecargaría la aplicación de forma innecesaria. También pasamos las colecciones de List a Set, y en el paso siguiente veremos por qué.",
      h:`<p>Cambios en <code>Cliente</code>:</p>
         <ul>
           <li>Se comentan los dos bloques <code>@ManyToMany</code>.</li>
           <li>Se añade <code>@OneToMany</code> hacia <code>Set&lt;ClienteDireccion&gt;</code>.</li>
           <li>Las colecciones pasan de <code>List</code> a <code>Set</code> (y de <code>ArrayList</code> a <code>HashSet</code> en el constructor).</li>
         </ul>
         <p class="warn"><b>IMPORTANTE:</b> esta relación debe ir en <code>FetchType.LAZY</code> de manera <b>obligatoria</b>. Con EAGER, cargar un cliente arrastraría todas sus direcciones y los clientes de cada dirección.</p>
         <p class="note">El <code>Set</code> evita duplicados — y por eso es tan importante el <code>equals()</code>/<code>hashCode()</code> del paso anterior.</p>` },

    { t:"¿Por qué pasamos de List a Set?", view:"teoria", tree:4,
      q:{q:"¿Qué tiene de malo que un cliente aparezca dos veces en la lista de resultados?",
         a:"Que no es un dato real: es un efecto de cómo el JOIN multiplica las filas. La aplicación mostraría información falsa y, al guardar, podrías duplicar registros en la base de datos."},
      n:"Este cambio de List a Set no es un capricho de estilo. Tiene tres motivos bien concretos.",
      h:`<p>Al mapear la entidad del medio hemos cambiado <code>List</code> por <code>Set</code> y <code>ArrayList</code> por <code>HashSet</code>. No es cuestión de gusto; hay tres razones.</p>

         <h4>1 · Los duplicados del JOIN</h4>
         <p>Cuando Hibernate trae un cliente junto con una colección mediante un <code>JOIN</code>, la base de datos devuelve <b>una fila por cada elemento de la colección</b>. Si además hay dos colecciones, las filas se multiplican entre sí.</p>
         <pre class="mini">clientes JOIN cuentas       -> 1 cliente x 3 cuentas  = 3 filas
         JOIN direcciones   -> 3 filas x 2 direcciones = 6 filas</pre>
         <p>Con <code>List</code>, ese cliente aparecería repetido. Con <code>Set</code> no: el conjunto descarta los repetidos y te queda un único cliente.</p>

         <h4>2 · El significado de la relación</h4>
         <p>Un cliente no tiene «la segunda dirección» ni «la cuarta cuenta»: tiene <b>un conjunto</b> de direcciones, sin orden ni posiciones. <code>Set</code> dice exactamente eso en el código; <code>List</code> promete un orden que la base de datos no garantiza.</p>
         <p class="note">Si alguna vez <b>sí</b> necesitas conservar el orden, existe <code>@OrderColumn</code>, que añade una columna de posición a la tabla. Pero entonces el orden pasa a ser un dato más que hay que mantener.</p>

         <h4>3 · El coste de MultipleBagFetchException</h4>
         <p>Hibernate llama <i>bag</i> a una <code>List</code> sin columna de orden. Si intentas cargar <b>dos</b> colecciones de tipo <i>bag</i> a la vez, lanza <code>MultipleBagFetchException</code> y la aplicación ni siquiera arranca. Con <code>Set</code> ese problema desaparece.</p>

         <p class="warn">La contrapartida: un <code>HashSet</code> coloca cada elemento según su <code>hashCode()</code>. Si ese método está mal escrito, dos objetos iguales acaban en posiciones distintas y la colección se comporta de forma imprevisible. Por eso el <code>equals()</code> y el <code>hashCode()</code> del paso anterior dejan de ser un detalle: son el requisito para que el <code>Set</code> funcione.</p>` },

    { t:"Probamos el mapeo de la entidad del medio", view:"browser", run:true, tree:4, app:["app-nueva-dir2","app-direcciones2"], run:true,
      n:"Volvemos a probar. El comportamiento que ve el usuario es exactamente el mismo que antes: añadimos una dirección a un cliente y aparece en su lista. Lo que ha cambiado está por debajo: ahora la tabla del medio es una entidad nuestra, y eso es lo que nos permitirá guardar en ella la fecha de alta.",
      h:`<p>Desde fuera, nada ha cambiado: se añade una dirección y aparece en la lista del cliente.</p>
         <p>Por dentro sí. Antes, <code>clientesdirecciones</code> era una tabla invisible que gestionaba Hibernate; ahora es la entidad <code>ClienteDireccion</code>, con su propio repositorio y su propio DTO.</p>
         <p class="note">Ese es el precio y la ventaja del mapeo A: más código, pero la tabla del medio pasa a ser tuya. En el último capítulo le añadiremos una columna de fecha, algo que con <code>@ManyToMany</code> sería imposible.</p>` }
  ]}
]},

/* =========================================================
   4. JPQL
   ========================================================= */
{ id:"c4", title:"El lenguaje de consultas JPQL", sections:[
  { id:"s15", title:"JPQL", steps:[
    { t:"Qué es JPQL", view:"teoria", tree:4,
      n:"J P Q L, Java Persistence Query Language, es un lenguaje de consulta orientado a objetos, independiente de la plataforma, definido como parte de la especificación J P A. Se usa para hacer consultas contra las entidades. Está inspirado en S Q L y se le parece mucho en la sintaxis, pero opera con objetos entidad en lugar de hacerlo directamente con las tablas.",
      h:`<p><b>JPQL</b> (Java Persistence Query Language) es un lenguaje de consulta orientado a objetos, independiente de la plataforma, definido como parte de la especificación JPA.</p>
         <p>Está muy inspirado en SQL y sus consultas se le parecen en la sintaxis, pero <b>opera con entidades JPA</b>, no con tablas.</p>
         <p>Además de recuperar objetos (<code>SELECT</code>), soporta consultas de actualización (<code>UPDATE</code>) y borrado (<code>DELETE</code>), y permite filtrar por multitud de criterios.</p>` },

    { t:"De SQL nativo a JPQL", q:{q:"¿Por qué escribir Cuenta con mayúscula y no cuentas?", a:"Porque JPQL no consulta tablas, consulta entidades. Cuenta es la clase Java; cuentas es la tabla. Si renombras la tabla y actualizas la @Table, la consulta JPQL sigue funcionando sin tocarla."}, file:"CuentaRepository@3", lines:[18,19,20,21,23,24,25,26,28,29], view:"split", db:"cuentas", tree:4,
      n:"Recuerda cómo definimos findAllByCliente con una consulta nativa. Pasándola a J P Q L quedaría así: select c from Cuenta c where c punto cliente punto id igual a dos puntos i d c. Fíjate en que ya no hay nativeQuery.",
      h:`<table class="tbl">
           <tr><th>SQL nativo</th><th>JPQL</th></tr>
           <tr><td><code>SELECT * FROM cuentas</code></td><td><code>SELECT c FROM Cuenta c</code></td></tr>
           <tr><td><code>WHERE idcliente = :idc</code></td><td><code>WHERE c.cliente.id = :idc</code></td></tr>
           <tr><td>Requiere <code>nativeQuery = true</code></td><td>Sin <code>nativeQuery</code></td></tr>
         </table>
         <p><b>Cuenta</b> hace referencia a la entidad <code>Cuenta.java</code>, y <code>c.cliente.id</code> al <code>id</code> del objeto <code>Cliente</code> declarado dentro de <code>Cuenta.java</code>.</p>
         <p class="note">Como ves, es muy parecido a SQL pero orientado a entidades: navegas por los atributos de los objetos con el punto.</p>` }
  ]}
]},

/* =========================================================
   5. EXTENDIENDO LOS REPOSITORIOS
   ========================================================= */
{ id:"c5", title:"Extendiendo los repositorios", sections:[
  { id:"s16", title:"Métodos personalizados", steps:[
    { t:"Cuándo hace falta", view:"teoria", tree:4,
      n:"Los repositorios vienen con un conjunto de métodos predefinidos y permiten añadir métodos personalizados. Pero si queremos un método más complejo, que no es de los predeterminados y que con una anotación @Query no se puede resolver, tenemos que implementarlo y programarlo nosotros.",
      h:`<p>Spring Data facilita mucho el trabajo con entidades, pero a veces necesitas un método que:</p>
         <ul>
           <li>No está entre los predefinidos de <code>JpaRepository</code>, <b>y</b></li>
           <li>No se puede resolver con una simple <code>@Query</code>.</li>
         </ul>
         <p>Como ejemplo, vamos a implementar nosotros el método que añade cuentas a un cliente — aunque <code>CuentaRepository</code> ya lo trae, supondremos que no.</p>` },

    { t:"1 · La interfaz nueva", file:"CustomCuentaRepository", lines:[5,6,7], view:"code", tree:4,
      n:"Primero creamos una interfaz nueva que contendrá las declaraciones del método nuevo. La llamamos CustomCuentaRepository.",
      h:`<p>Creamos <code>CustomCuentaRepository.java</code> con la declaración del método.</p>` },

    { t:"2 · El repositorio la extiende", file:"CuentaRepository@4", lines:[14,15,16,17], view:"code", tree:4,
      n:"Ahora hacemos que CuentaRepository extienda también la nueva interfaz. Observa que ahora extiende de JpaRepository y de CustomCuentaRepository.",
      h:`<pre class="mini">public interface CuentaRepository extends JpaRepository&lt;Cuenta, Long&gt;,
                                          CustomCuentaRepository{</pre>
         <p>Ya podemos llamar al método nuevo. ¿Pero quién pone su código?</p>` },

    { t:"3 · La implementación con EntityManager", q:{q:"¿Por qué buscamos el cliente antes de persistir la cuenta?", a:"Porque el cliente que llega del DTO es un objeto nuevo, desconectado del contexto de persistencia. Si se lo asignas tal cual a la cuenta, Hibernate intenta insertar un cliente que ya existe. Al recuperarlo con findById obtienes la instancia gestionada."}, file:"CustomCuentaRepositoryImpl", lines:[19,20,25,26,27,28,29,30], view:"split", db:"cuentas", tree:4,
      n:"Creamos una clase que implementa la interfaz. Dentro tenemos un EntityManager, que es el gestor de las entidades mapeadas en la aplicación. Se inyecta mediante la anotación @PersistenceContext, que inyecta una unidad de persistencia.",
      h:`<p>El <b>EntityManager</b> es el gestor de las entidades mapeadas. Se inyecta con <code>@PersistenceContext</code>, que inyecta una unidad de persistencia con la que trabaja JPA.</p>
         <h4>Operaciones más comunes</h4>
         <table class="tbl">
           <tr><th>Método</th><th>Qué hace</th></tr>
           <tr><td><code>persist</code></td><td>Almacena un objeto en la base de datos.</td></tr>
           <tr><td><code>contains</code></td><td>Comprueba si la entidad está persistida. Devuelve <code>true</code> o <code>false</code>.</td></tr>
           <tr><td><code>find</code></td><td>Localiza una entidad por su clave primaria.</td></tr>
           <tr><td><code>remove</code></td><td>Elimina una entidad de la base de datos.</td></tr>
           <tr><td><code>flush</code></td><td>Sincroniza con la base de datos.</td></tr>
         </table>
         <p class="note">La clase lleva también <code>@Repository</code> y <code>@Transactional</code>.</p>` },

    { t:"4 · El DTO y las referencias circulares", file:"CuentaDTO@1", lines:[47,48,49], view:"code", tree:4,
      n:"Hay que destacar el D T O de Cuenta: a la hora de convertir a entidad hemos comentado el mapeo del cliente, para evitar el error de referencias circulares. Por eso en la implementación del repositorio buscamos el cliente y lo pasamos directamente a la entidad Cuenta.",
      h:`<p>En <code>CuentaDTO.convertToEntity</code> está <b>comentado</b> el mapeo del cliente, para evitar el error de referencias circulares.</p>
         <p>Por eso en <code>CustomCuentaRepositoryImpl.saveCustom</code> buscamos el cliente con <code>findById</code> y se lo asignamos a la cuenta <b>antes</b> de persistirla.</p>
         <p class="warn">Si no lo haces así, al persistir la cuenta Hibernate intentará persistir también un cliente "nuevo" a medio construir.</p>` }
  ]}
]},

/* =========================================================
   6. MAPEANDO RELACIONES (2 de 2)
   ========================================================= */
{ id:"c6", title:"Mapeando relaciones (2 de 2)", sections:[
  { id:"s17", title:"N a N con atributo y fechas", steps:[
    { t:"Modificamos la base de datos",  img:["er-fechas", "wb-alter-fechaalta", "wb-fechaalta-vacia", "wb-fechaalta-llena"], file:"sqlFechas", lines:[1,2,5,7,8], view:"split", db:"clientesdireccionesFecha", col:"fechaalta", tree:4,
      n:"Añadimos un campo de fecha a la relación N a N y, de paso, una fecha de nacimiento al cliente. Al añadir la columna fechaalta a clientesdirecciones, se crea vacía: lanzamos un update con now para darle un valor por defecto a todos los registros.",
      h:`<p>Dos cambios en el esquema:</p>
         <ol>
           <li><code>clientesdirecciones</code> gana la columna <code>fechaalta</code> de tipo <b>DATETIME</b> (fecha y hora).</li>
           <li><code>clientes</code> gana la columna <code>fechanacimiento</code> de tipo <b>DATE</b> (solo fecha).</li>
         </ol>
         <p class="warn">La columna se crea <b>vacía</b>. Lanzamos <code>UPDATE clientesdirecciones SET fechaalta=now();</code> para que todos los registros tengan una fecha de alta por defecto.</p>
         <p class="note">Más tarde, al dar de alta un registro, asignaremos el valor a mano.</p>` },

    { t:"@Temporal en Cliente", q:{q:"¿Por qué java.util.Date y no java.sql.Date?", a:"Porque java.sql.Date solo guarda la fecha y pertenece a la capa JDBC. @Temporal está pensada para java.util.Date y es la anotación la que decide si se guarda fecha, hora o ambas."},  img:["wb-fechanacimiento"], app:["app-lista-fecha", "app-actualizar-fecha"], run:true, file:"Cliente@5", lines:[22,23,24,25], view:"split", db:"clientesFecha", col:"fechanacimiento", tree:4,
      n:"En la entidad Cliente añadimos el atributo fecha nacimiento, de tipo Date, con la anotación @Temporal y el tipo DATE. Muy importante: la clase que hay que importar para la fecha es java punto util punto Date.",
      h:`<p class="warn"><b>Importante:</b> la clase a importar es <code>java.util.Date</code>, no <code>java.sql.Date</code>.</p>
         <p>Con <code>@Temporal</code> se mapean las fechas de forma simple, indicando si el atributo guarda hora, fecha, o ambas:</p>
         <table class="tbl">
           <tr><th>Valor</th><th>Qué guarda</th></tr>
           <tr><td><code>TemporalType.DATE</code></td><td>Solo la fecha, descartando la hora.</td></tr>
           <tr><td><code>TemporalType.TIME</code></td><td>Solo la hora, descartando la fecha.</td></tr>
           <tr><td><code>TemporalType.TIMESTAMP</code></td><td>Fecha y hora.</td></tr>
         </table>
         <p>Para <code>fechaNacimiento</code> usamos <b>DATE</b>: no nos interesa la hora de nacimiento.</p>` },

    { t:"@Temporal en ClienteDireccion",  app:["app-dir-fecha"], run:true, file:"ClienteDireccion@2", lines:[21,22,23], view:"split", db:"clientesdireccionesFecha", col:"fechaalta", tree:4,
      n:"Y en ClienteDireccion hacemos lo mismo con el atributo fecha alta, pero en este caso con TIMESTAMP, porque almacenamos fecha y hora. La clase Direccion queda exactamente igual.",
      h:`<p>Aquí sí queremos la hora, así que usamos <code>TemporalType.TIMESTAMP</code>, que se corresponde con el <code>DATETIME</code> de MySQL.</p>
         <p>La clase <code>Direccion.java</code> queda <b>exactamente igual</b>: el atributo nuevo pertenece a la relación, no a la dirección.</p>
         <p class="note">Queda crear <code>ClienteDireccionDTO.java</code> y adaptar los servicios y las vistas para mostrar y asignar la fecha de alta.</p>` },

    { t:"Fin de la unidad",  img:["er-completo", "er-fechas"], view:"teoria", tree:4,
      n:"Y con esto terminamos la unidad siete. Has visto el desfase objeto relacional, el mapeo de entidades con J P A, los tres tipos de relaciones, el lenguaje J P Q L, la extensión de repositorios y el trabajo con fechas. Enhorabuena.",
      h:`<h4>Lo que has recorrido</h4>
         <ul>
           <li>El desfase objeto-relacional y por qué necesitamos un ORM.</li>
           <li><code>@Entity</code>, <code>@Table</code>, <code>@Id</code>, <code>@GeneratedValue</code>, <code>@Column</code>.</li>
           <li>Repositorios con <code>JpaRepository</code>, <code>@Repository</code> y <code>@Transactional</code>.</li>
           <li>Relaciones <b>1 a 1</b>, <b>1 a N</b> y <b>N a N</b>, en sus dos variantes.</li>
           <li>Lazy frente a Eager, y el borrado de elementos hijos.</li>
           <li><b>JPQL</b> y la extensión de repositorios con <code>EntityManager</code>.</li>
           <li>Fechas con <code>@Temporal</code>.</li>
         </ul>
         <p class="note">Recuerda la regla que se repite en toda la unidad: <b>el lado que tiene la clave ajena en su tabla lleva <code>@JoinColumn</code>; el otro lado lleva <code>mappedBy</code>.</b></p>` }
  ]}
]}

];
