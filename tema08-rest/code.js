/* ===========================================================
   Unidad 8 · Servicios REST — código del proyecto demo7
   Fuente: apuntes "Unidad 8 - Servicios REST" v1.0.1
   =========================================================== */

window.CODE = {

/* ---------- configuración ---------- */
"pom": { name:"pom.xml", path:"demo7", lang:"xml", src:
`<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-thymeleaf</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-devtools</artifactId>
        <scope>runtime</scope>
        <optional>true</optional>
    </dependency>
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>`},

"pomVal": { name:"pom.xml", path:"demo7", lang:"xml", src:
`<!-- Para las validaciones de Bean Validation -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>

<!-- Para HATEOAS: EntityModel, CollectionModel y los enlaces -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-hateoas</artifactId>
</dependency>`},

"Demo7Application": { name:"Demo7Application.java", path:"com.example.demo", lang:"java", src:
`package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Demo7Application {

    public static void main(String[] args) {
        SpringApplication.run(Demo7Application.class, args);
    }
}`},

/* ---------- el controlador REST, por versiones ---------- */
"Rest@1": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`package com.example.demo.web.webservice;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ClienteRestController {

    private static final Logger log =
            LoggerFactory.getLogger(ClienteRestController.class);

}`},

"Rest@2": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`package com.example.demo.web.webservice;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/ws")
public class ClienteRestController {

    private static final Logger log =
            LoggerFactory.getLogger(ClienteRestController.class);

}`},

"Rest@3": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`package com.example.demo.web.webservice;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.service.ClienteService;

@RestController
@RequestMapping("/ws")
public class ClienteRestController {

    private static final Logger log =
            LoggerFactory.getLogger(ClienteRestController.class);

    @Autowired
    private ClienteService clienteService;

    // Listar los clientes
    @GetMapping("/clientes")
    public ResponseEntity<List<ClienteDTO>> findAll() {

        log.info("ClienteRestController - findAll: Mostramos todos los clientes");

        List<ClienteDTO> listaClientesDTO = clienteService.findAll();

        return new ResponseEntity<>(listaClientesDTO, HttpStatus.OK);
    }
}`},

"Rest@4": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // Listar los clientes, filtrando opcionalmente por apellidos
    @GetMapping("/clientes")
    public ResponseEntity<List<ClienteDTO>> findAll(
            @RequestParam(value = "apellidos", defaultValue = "") String apellidos) {

        List<ClienteDTO> listaClientesDTO = null;

        if (apellidos.isBlank()) {
            log.info("ClienteRestController - findAll: Mostramos todos los clientes");
            listaClientesDTO = clienteService.findAll();
        } else {
            log.info("ClienteRestController - findAll: Mostramos los clientes con apellidos " + apellidos);
            listaClientesDTO = clienteService.findByApellidos(apellidos);
        }

        return new ResponseEntity<>(listaClientesDTO, HttpStatus.OK);
    }`},

"Rest@5": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // Localizamos un cliente por id
    @GetMapping("/clientes/{idCliente}")
    public ResponseEntity<ClienteDTO> findById(@PathVariable("idCliente") Long idCliente) {

        log.info("ClienteRestController - findById: Localizamos el cliente con id:" + idCliente);

        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(idCliente);
        clienteDTO = clienteService.findById(clienteDTO);

        if (clienteDTO == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        } else {
            return new ResponseEntity<>(clienteDTO, HttpStatus.OK);
        }
    }`},

"Rest@6": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // Alta de clientes
    @PostMapping("/clientes")
    public ResponseEntity<ClienteDTO> add(@RequestBody ClienteDTO clienteDTO) {

        log.info("ClienteRestController - add: Anyadimos un nuevo cliente");

        clienteDTO = clienteService.save(clienteDTO);

        if (clienteDTO == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        } else {
            return new ResponseEntity<>(clienteDTO, HttpStatus.OK);
        }
    }`},

"Rest@7": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // Actualizacion de clientes
    @PutMapping("/clientes")
    public ResponseEntity<ClienteDTO> update(@RequestBody ClienteDTO clienteDTO) {

        log.info("ClienteRestController - update: Modificamos el cliente: " + clienteDTO.getId());

        // Obtenemos el cliente para verificar que existe
        ClienteDTO clienteExDTO = new ClienteDTO();
        clienteExDTO.setId(clienteDTO.getId());
        clienteExDTO = clienteService.findById(clienteExDTO);

        if (clienteExDTO == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        } else {
            clienteDTO = clienteService.save(clienteDTO);
            return new ResponseEntity<>(clienteDTO, HttpStatus.OK);
        }
    }`},

"Rest@8": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // Borrar un cliente
    @DeleteMapping("/clientes/{idCliente}")
    public ResponseEntity<String> delete(@PathVariable("idCliente") Long idCliente) {

        log.info("ClienteRestController - delete: Borramos el cliente:" + idCliente);

        // Creamos un cliente y le asignamos el id. Este cliente es el que se va a borrar
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(idCliente);
        clienteService.delete(clienteDTO);

        return new ResponseEntity<>("Cliente borrado satisfactoriamente", HttpStatus.OK);
    }`},

"Rest@9": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // Listado paginado
    @GetMapping("/clientes")
    public Page<ClienteDTO> getAll(@PageableDefault(size = 5) Pageable pageable) {

        log.info("Obtenemos los clientes de la pagina " + pageable.getPageNumber());

        return clienteService.getAll(pageable);
    }`},

/* ---------- DTO con anotaciones de Jackson ---------- */
"ClienteDTO@0": { name:"ClienteDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;
import java.util.List;

import lombok.Data;
import lombok.ToString;

@Data
public class ClienteDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;
    private String nif;
    private String nombre;
    private String apellidos;
    private String claveSeguridad;
    private String email;

    @ToString.Exclude
    private RecomendacionDTO recomendacionDTO;

    @ToString.Exclude
    private List<CuentaDTO> listaCuentasDTO;

    @ToString.Exclude
    private List<ClienteDireccionDTO> listaClientesDireccionesDTO;

    ...
}`},

"ClienteDTO@1": { name:"ClienteDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import lombok.Data;
import lombok.ToString;

@Data
public class ClienteDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;
    private String nif;
    private String nombre;
    private String apellidos;
    private String claveSeguridad;
    private String email;

    @ToString.Exclude
    @JsonManagedReference
    private RecomendacionDTO recomendacionDTO;

    @ToString.Exclude
    @JsonManagedReference
    private List<CuentaDTO> listaCuentasDTO;

    //@ToString.Exclude
    //private List<DireccionDTO> listaDireccionesDTO;

    @ToString.Exclude
    @JsonIgnore
    private List<ClienteDireccionDTO> listaClientesDireccionesDTO;

    ...
}`},

"RecomendacionDTO@1": { name:"RecomendacionDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonBackReference;

import lombok.Data;
import lombok.ToString;

@Data
public class RecomendacionDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;
    private String observaciones;

    @ToString.Exclude
    @JsonBackReference
    private ClienteDTO clienteDTO;

    ...
}`},

"CuentaDTO@1": { name:"CuentaDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonBackReference;

import lombok.Data;
import lombok.ToString;

@Data
public class CuentaDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;
    private String banco;
    private String sucursal;
    private String dc;
    private String numeroCuenta;
    private float saldoActual;

    @ToString.Exclude
    @JsonBackReference
    private ClienteDTO clienteDTO;

    ...
}`},

"ClienteDTOVal": { name:"ClienteDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

...

@Data
public class ClienteDTO implements Serializable {

    private Long id;

    @NotBlank(message = "El NIF no puede estar vacío")
    @Pattern(regexp = "\\\\d{8}[A-Za-z]", message = "El NIF debe tener 8 dígitos y una letra")
    private String nif;

    @NotBlank(message = "El nombre no puede estar vacío")
    @Size(min = 2, max = 45, message = "El nombre debe tener entre 2 y 45 caracteres")
    private String nombre;

    @NotBlank(message = "Los apellidos no pueden estar vacíos")
    @Size(max = 100)
    private String apellidos;

    @NotBlank(message = "El correo no puede estar vacío")
    @Email(message = "El correo electrónico no es válido")
    private String email;

    @Past(message = "La fecha de nacimiento debe ser anterior a hoy")
    private Date fechaNacimiento;

    ...
}`},

"RestVal": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`    // El @Valid dispara la validación del cuerpo de la petición
    @PostMapping("/clientes")
    public ResponseEntity<ClienteDTO> add(@Valid @RequestBody ClienteDTO clienteDTO) {

        log.info("ClienteRestController - add: Anyadimos un nuevo cliente");

        clienteDTO = clienteService.save(clienteDTO);

        return new ResponseEntity<>(clienteDTO, HttpStatus.CREATED);
    }`},

/* ---------- excepciones ---------- */
"ResourceNotFound": { name:"ResourceNotFoundException.java", path:"com.example.demo.exception", lang:"java", src:
`package com.example.demo.exception;

public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}`},

"ConflictEx": { name:"ConflictException.java", path:"com.example.demo.exception", lang:"java", src:
`package com.example.demo.exception;

public class ConflictException extends RuntimeException {

    public ConflictException(String message) {
        super(message);
    }
}`},

"ApiErrorDTO": { name:"ApiErrorDTO.java", path:"com.example.demo.exception", lang:"java", src:
`package com.example.demo.exception;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class ApiErrorDTO {

    private int status;
    private String error;
    private String message;
    private String path;
    private LocalDateTime timestamp;

    public ApiErrorDTO(int status, String error, String message, String path) {
        this.status = status;
        this.error = error;
        this.message = message;
        this.path = path;
        this.timestamp = LocalDateTime.now();
    }
}`},

"GlobalHandler": { name:"GlobalExceptionHandler.java", path:"com.example.demo.exception", lang:"java", src:
`package com.example.demo.exception;

import org.hibernate.exception.ConstraintViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class GlobalExceptionHandler {

    /* 404 - Recurso no encontrado */
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiErrorDTO> handleNotFound(
            ResourceNotFoundException ex,
            HttpServletRequest request) {

        ApiErrorDTO error = new ApiErrorDTO(
                HttpStatus.NOT_FOUND.value(),
                "NOT_FOUND",
                ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }

    /* 409 - Conflictos (ej: email duplicado) */
    @ExceptionHandler({ConflictException.class, DataIntegrityViolationException.class})
    public ResponseEntity<ApiErrorDTO> handleConflict(
            Exception ex,
            HttpServletRequest request) {

        ApiErrorDTO error = new ApiErrorDTO(
                HttpStatus.CONFLICT.value(),
                "CONFLICT",
                "Conflicto de datos: " + ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
    }

    /* 400 - Violaciones de constraints */
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiErrorDTO> handleConstraintViolation(
            ConstraintViolationException ex,
            HttpServletRequest request) {

        ApiErrorDTO error = new ApiErrorDTO(
                HttpStatus.BAD_REQUEST.value(),
                "BAD_REQUEST",
                ex.getMessage(),
                request.getRequestURI()
        );
        return ResponseEntity.badRequest().body(error);
    }

    /* 500 - Error inesperado */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorDTO> handleGeneric(
            Exception ex,
            HttpServletRequest request) {

        ApiErrorDTO error = new ApiErrorDTO(
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "INTERNAL_SERVER_ERROR",
                "Error inesperado",
                request.getRequestURI()
        );
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }
}`},

"HandlerVal": { name:"GlobalExceptionHandler.java", path:"com.example.demo.exception", lang:"java", src:
`    /* 400 - Errores de validación de @Valid */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationExceptions(
            MethodArgumentNotValidException ex) {

        Map<String, String> errors = new HashMap<>();

        ex.getBindingResult().getFieldErrors().forEach(error ->
                errors.put(error.getField(), error.getDefaultMessage()));

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errors);
    }`},

/* ---------- servicio ---------- */
"ServiceImpl@1": { name:"ClienteServiceImpl.java", path:"com.example.demo.service", lang:"java", src:
`@Service
public class ClienteServiceImpl implements ClienteService {

    private static final Logger log =
            LoggerFactory.getLogger(MethodHandles.lookup().lookupClass());

    @Autowired
    private ClienteRepository clienteRepository;

    @Override
    public Page<ClienteDTO> getAll(Pageable pageable) {

        Page<ClienteDTO> listaClientesDTO = clienteRepository.findAll(pageable)
                .map(c -> ClienteDTO.convertToDTO(c));

        return listaClientesDTO;
    }

    ...
}`},

"ServiceImpl@2": { name:"ClienteServiceImpl.java", path:"com.example.demo.service", lang:"java", src:
`import com.example.demo.exception.ConflictException;
import com.example.demo.exception.ResourceNotFoundException;

...

@Service
public class ClienteServiceImpl implements ClienteService {

    @Autowired
    private ClienteRepository clienteRepository;

    @Override
    public ClienteDTO findById(Long idCliente) {

        Cliente cliente = clienteRepository.findById(idCliente)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Cliente no encontrado con id: " + idCliente));

        return ClienteDTO.convertToDTO(cliente);
    }

    @Override
    public ClienteDTO add(ClienteDTO clienteDTO) {

        clienteRepository.findByEmail(clienteDTO.getEmail())
                .ifPresent(c -> {
                    throw new ConflictException("Ya existe un cliente con ese email");
                });

        Cliente cliente = ClienteDTO.convertToEntity(clienteDTO);
        cliente = clienteRepository.save(cliente);

        return ClienteDTO.convertToDTO(cliente);
    }

    @Override
    public void delete(Long idCliente) {

        // Comprobamos que el cliente existe
        if (!clienteRepository.existsById(idCliente)) {
            throw new ResourceNotFoundException("Cliente no encontrado con id: " + idCliente);
        }

        clienteRepository.deleteById(idCliente);
    }

    @Override
    public ClienteDTO update(Long idCliente, ClienteDTO clienteDTO) {

        // Buscar el cliente existente
        Cliente cliente = clienteRepository.findById(idCliente)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Cliente no encontrado con id: " + idCliente));

        // Validar consistencia de IDs
        if (clienteDTO.getId() != null && !idCliente.equals(clienteDTO.getId())) {
            throw new ConflictException("El ID del cliente a actualizar y del DTO no coinciden.");
        }

        // Actualizar solo los campos permitidos
        cliente.setNombre(clienteDTO.getNombre());
        cliente.setApellidos(clienteDTO.getApellidos());
        cliente.setEmail(clienteDTO.getEmail());

        // Guardar y devolver
        cliente = clienteRepository.save(cliente);
        return ClienteDTO.convertToDTO(cliente);
    }
}`},

"ServiceIface": { name:"ClienteService.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.example.demo.model.dto.ClienteDTO;

public interface ClienteService {

    Page<ClienteDTO> getAll(Pageable pageable);

    List<ClienteDTO> findAll();
    List<ClienteDTO> findByApellidos(String apellidos);
    ClienteDTO findById(ClienteDTO clienteDTO);
    ClienteDTO save(ClienteDTO clienteDTO);
    void delete(ClienteDTO clienteDTO);
}`},

"RepoApellidos": { name:"ClienteRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cliente;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface ClienteRepository extends JpaRepository<Cliente, Long> {

    // Spring Data deduce la consulta a partir del nombre del método
    List<Cliente> findByApellidosContainingIgnoreCase(String apellidos);

    // Lo usa el servicio para detectar emails duplicados
    Optional<Cliente> findByEmail(String email);
}`},

/* ---------- HATEOAS ---------- */
"Hateoas@1": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`import org.springframework.hateoas.EntityModel;
import org.springframework.hateoas.Link;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.linkTo;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.methodOn;

...

    // Un cliente, envuelto en un EntityModel con sus enlaces
    @GetMapping("/clientes/{idCliente}")
    public ResponseEntity<EntityModel<ClienteDTO>> findById(
            @PathVariable("idCliente") Long idCliente) {

        ClienteDTO clienteDTO = clienteService.findById(idCliente);

        EntityModel<ClienteDTO> respuesta = EntityModel.of(clienteDTO);

        // Enlace a sí mismo
        Link self = linkTo(methodOn(ClienteRestController.class)
                        .findById(idCliente)).withSelfRel();

        // Enlaces a los recursos relacionados
        Link cuentas = linkTo(methodOn(CuentaRestController.class)
                        .findAllByCliente(idCliente)).withRel("cuentas");

        Link direcciones = linkTo(methodOn(DireccionRestController.class)
                        .findAllByCliente(idCliente)).withRel("direcciones");

        respuesta.add(self, cuentas, direcciones);

        return ResponseEntity.ok(respuesta);
    }`},

"Hateoas@2": { name:"ClienteRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`import org.springframework.hateoas.CollectionModel;

...

    // La colección entera: cada elemento con sus enlaces, y un enlace de la propia lista
    @GetMapping("/clientes")
    public ResponseEntity<CollectionModel<EntityModel<ClienteDTO>>> findAll() {

        List<EntityModel<ClienteDTO>> clientesConEnlaces = clienteService.findAll()
                .stream()
                .map(c -> EntityModel.of(c,
                        linkTo(methodOn(ClienteRestController.class)
                                .findById(c.getId())).withSelfRel(),
                        linkTo(methodOn(CuentaRestController.class)
                                .findAllByCliente(c.getId())).withRel("cuentas")))
                .toList();

        CollectionModel<EntityModel<ClienteDTO>> respuesta =
                CollectionModel.of(clientesConEnlaces);

        respuesta.add(linkTo(methodOn(ClienteRestController.class)
                        .findAll()).withSelfRel());

        return ResponseEntity.ok(respuesta);
    }`},

"HateoasDTO": { name:"ClienteDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`@Data
public class ClienteDTO implements Serializable {

    private Long id;
    private String nif;
    private String nombre;
    private String apellidos;
    private String email;

    /*
     * Con HATEOAS las colecciones dejan de viajar dentro del cliente:
     * en su lugar el cliente lleva un enlace al recurso que las sirve.
     *
     * @ToString.Exclude
     * @JsonManagedReference
     * private List<CuentaDTO> listaCuentasDTO;
     */

    ...
}`},

/* ---------- ejemplos de JSON ---------- */
"jsonNivel3": { name:"cliente-hateoas.json", path:"respuesta del servidor", lang:"json", src:
`[
  {
    "id": 1,
    "nif": "44999594K",
    "nombre": "Keiko",
    "apellidos": "Meadows",
    "claveseguridad": "1732",
    "email": "meadowskeiko6933@icloud.net",
    "fechanacimiento": "2023-01-03",
    "links": [
      {
        "rel": "self",
        "href": "http://localhost:8888/clientes/1"
      },
      {
        "rel": "listaDirecciones",
        "href": "http://localhost:8888/clientes/1/direcciones"
      },
      {
        "rel": "listaCuentas",
        "href": "http://localhost:8888/clientes/1/cuentas"
      }
    ]
  }
]`},

"jsonXml": { name:"cliente.xml", path:"respuesta del servidor", lang:"xml", src:
`<Personas>
    <Persona>
        <id>5</id>
        <nif>51724739D</nif>
        <nombre>Diana</nombre>
        <apellidos>Dickerson</apellidos>
        <claveseguridad>5053</claveseguridad>
        <email>d-dickerson5965@aol.net</email>
        <fechanacimiento>2023-01-05</fechanacimiento>
    </Persona>
</Personas>`}

};

/* ===========================================================
   Datos: los mismos clientes de la Unidad 7
   =========================================================== */
window.CLIENTES = [
 {id:1,  nif:"44999594K", nombre:"Keiko",   apellidos:"Meadows",   claveSeguridad:"1732", email:"meadowskeiko6933@icloud.net", fechaNacimiento:"2023-01-03"},
 {id:2,  nif:"28553744Y", nombre:"Whoopi",  apellidos:"Phelps",    claveSeguridad:"4488", email:"w-phelps@aol.ca",             fechaNacimiento:"2023-01-12"},
 {id:3,  nif:"25861374E", nombre:"Hilary",  apellidos:"Mcmahon",   claveSeguridad:"5418", email:"hmcmahon6589@google.org",     fechaNacimiento:"2022-12-30"},
 {id:4,  nif:"12242423G", nombre:"Hunter",  apellidos:"Frederick", claveSeguridad:"1332", email:"h_frederick@icloud.edu",      fechaNacimiento:"2023-01-20"},
 {id:5,  nif:"51724739D", nombre:"Diana",   apellidos:"Dickerson", claveSeguridad:"5053", email:"d-dickerson5965@aol.net",     fechaNacimiento:"2023-01-05"},
 {id:6,  nif:"13176696D", nombre:"Amber",   apellidos:"Ramirez",   claveSeguridad:"2375", email:"amber.ramirez6505@protonmail.org", fechaNacimiento:null},
 {id:7,  nif:"82568848H", nombre:"Chava",   apellidos:"Floyd",     claveSeguridad:"3011", email:"cfloyd@hotmail.couk",         fechaNacimiento:"2023-01-10"},
 {id:8,  nif:"03768520L", nombre:"Tatum",   apellidos:"Walsh",     claveSeguridad:"2463", email:"walsh_tatum2491@outlook.couk", fechaNacimiento:null},
 {id:9,  nif:"51976869H", nombre:"Ezekiel", apellidos:"Woodard",   claveSeguridad:"2707", email:"e-woodard@icloud.couk",       fechaNacimiento:null},
 {id:10, nif:"55172493N", nombre:"Coby",    apellidos:"Lester",    claveSeguridad:"9856", email:"c-lester7681@hotmail.couk",   fechaNacimiento:null},
 {id:11, nif:"48037186R", nombre:"Brielle", apellidos:"Howard",    claveSeguridad:"7848", email:"b_howard@aol.com",            fechaNacimiento:null},
 {id:12, nif:"71227610F", nombre:"Candace", apellidos:"Bates",     claveSeguridad:"4990", email:"c-bates@google.org",          fechaNacimiento:null}
];

window.RECOMENDACIONES = {
 1:{id:1, observaciones:"Quisque nonummy ipsum non arcu. Vivamus sit amet risus."},
 2:{id:2, observaciones:"Nullam velit dui, semper et, lacinia vitae,"},
 3:{id:3, observaciones:"mi felis, adipiscing fringilla, porttitor vulputate, lacus."},
 4:{id:4, observaciones:"diam at pretium aliquet, metus urna convallis"},
 5:{id:5, observaciones:"Fusce fermentum fermentum arcu. Vestibulum ante ipsum primis."}
};

window.CUENTAS = [
 {id:1,  banco:"7324", sucursal:"8921", dc:"50", numeroCuenta:"3279863463", saldoActual:14414.78, idCliente:2},
 {id:2,  banco:"5247", sucursal:"4648", dc:"76", numeroCuenta:"8012450658", saldoActual:16035.84, idCliente:2},
 {id:4,  banco:"7431", sucursal:"3431", dc:"37", numeroCuenta:"2762860738", saldoActual:3747.64,  idCliente:4},
 {id:6,  banco:"1854", sucursal:"6256", dc:"50", numeroCuenta:"0135102313", saldoActual:3713.53,  idCliente:3},
 {id:10, banco:"8386", sucursal:"0266", dc:"50", numeroCuenta:"9885779522", saldoActual:4738.74,  idCliente:1},
 {id:11, banco:"6789", sucursal:"3715", dc:"63", numeroCuenta:"2199081317", saldoActual:4258.32,  idCliente:1},
 {id:14, banco:"5587", sucursal:"6788", dc:"34", numeroCuenta:"7706192777", saldoActual:4673.03,  idCliente:5},
 {id:20, banco:"3018", sucursal:"4318", dc:"35", numeroCuenta:"5284872370", saldoActual:277.81,   idCliente:1}
];

/* Los dos controladores hermanos del de clientes: mismo patrón, sobre las
   relaciones. Están en el árbol para poder consultarlos. */
Object.assign(window.CODE, {

"CuentaRest": { name:"CuentaRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`package com.example.demo.web.webservice;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.dto.CuentaDTO;
import com.example.demo.service.CuentaService;

@RestController
@RequestMapping("/ws")
public class CuentaRestController {

    private static final Logger log =
            LoggerFactory.getLogger(CuentaRestController.class);

    @Autowired
    private CuentaService cuentaService;

    // Todas las cuentas de un cliente: /ws/clientes/{id}/cuentas
    @GetMapping("/clientes/{id}/cuentas")
    public ResponseEntity<List<CuentaDTO>> findAllByCliente(@PathVariable Integer id) {

        log.info("CuentaRestController - findAllByCliente: cuentas del cliente " + id);

        List<CuentaDTO> listaCuentasDTO = cuentaService.findAllByClienteId(id);

        return new ResponseEntity<>(listaCuentasDTO, HttpStatus.OK);
    }

    // Una cuenta concreta: /ws/cuentas/{id}
    @GetMapping("/cuentas/{id}")
    public ResponseEntity<CuentaDTO> findById(@PathVariable Integer id) {

        log.info("CuentaRestController - findById: busca la cuenta " + id);

        CuentaDTO cuentaDTO = cuentaService.findById(id);

        return new ResponseEntity<>(cuentaDTO, HttpStatus.OK);
    }
}` },

"DireccionRest": { name:"DireccionRestController.java", path:"com.example.demo.web.webservice", lang:"java", src:
`package com.example.demo.web.webservice;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.dto.DireccionDTO;
import com.example.demo.service.DireccionService;

@RestController
@RequestMapping("/ws")
public class DireccionRestController {

    private static final Logger log =
            LoggerFactory.getLogger(DireccionRestController.class);

    @Autowired
    private DireccionService direccionService;

    // Las direcciones de un cliente: /ws/clientes/{id}/direcciones
    @GetMapping("/clientes/{id}/direcciones")
    public ResponseEntity<List<DireccionDTO>> findAllByCliente(@PathVariable Integer id) {

        log.info("DireccionRestController - findAllByCliente: direcciones del cliente " + id);

        List<DireccionDTO> listaDireccionesDTO = direccionService.findAllByClienteId(id);

        return new ResponseEntity<>(listaDireccionesDTO, HttpStatus.OK);
    }
}` }

});
