/* ===========================================================
   Unidad 7 · Código fuente y estado de la base de datos
   Fuente: apuntes "Mapeo Objeto-Relacional con JPA en Spring Boot" v2.0.5
   =========================================================== */

window.CODE = {

/* ---------- unidad anterior (sin JPA) ---------- */
"Cliente@0": { name:"Cliente.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Objects;

import lombok.Data;

@Data
public class Cliente {

    private Long id;
    private String nif;
    private String nombre;
    private String apellidos;
    private String claveSeguridad;
    private String email;
    private Recomendacion recomendacion;

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null)
            return false;
        if (getClass() != obj.getClass())
            return false;
        Cliente other = (Cliente) obj;
        return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}`},

"pom": { name:"pom.xml", path:"demo6", lang:"xml", src:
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

"sqlUsuario": { name:"crearUsuario.sql", path:"MySQL Workbench · Query", lang:"sql", src:
`-- Creación del usuario (local y remoto)
CREATE USER 'usuariodemo'@'localhost' IDENTIFIED WITH sha256_password BY 'Contrasenya01%';
CREATE USER 'usuariodemo'@'%'         IDENTIFIED WITH sha256_password BY 'Contrasenya01%';

-- Si desde Users and Privileges no se conceden bien los permisos:
GRANT CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, SELECT, REFERENCES, RELOAD
  on *.* TO 'usuariodemo'@'localhost' WITH GRANT OPTION;
GRANT CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, SELECT, REFERENCES, RELOAD
  on *.* TO 'usuariodemo'@'%' WITH GRANT OPTION;

FLUSH PRIVILEGES;`},

"sqlEsquema": { name:"esquema.sql", path:"MySQL Workbench · Query", lang:"sql", src:
`CREATE SCHEMA demospringboot
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE demospringboot;

CREATE TABLE clientes (
  id              BIGINT       NOT NULL AUTO_INCREMENT,
  nif             VARCHAR(45)  NULL,
  nombre          VARCHAR(45)  NULL,
  apellidos       VARCHAR(100) NULL,
  claveseguridad  VARCHAR(100) NULL,
  email           VARCHAR(100) NULL,
  PRIMARY KEY (id)
);

CREATE TABLE recomendaciones (
  id             BIGINT       NOT NULL AUTO_INCREMENT,
  observaciones  VARCHAR(255) NULL,
  idcliente      BIGINT       NOT NULL,
  PRIMARY KEY (id),
  UNIQUE INDEX idcliente_UNIQUE (idcliente ASC),
  CONSTRAINT fk_recomendaciones_clientes
    FOREIGN KEY (idcliente) REFERENCES clientes (id)
);`},

"props": { name:"application.properties", path:"src/main/resources", lang:"props", src:
`aplicacion.nombre = Gesti\\u00f3n integral
asignatura = Servidor
server.port = 8888

# ===============================
# = DATA SOURCE
# ===============================
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://localhost:3306/demospringboot
spring.datasource.username=usuariodemo
spring.datasource.password=Contrasenya01%

# ===============================
# = JPA / HIBERNATE
# ===============================
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true

# ===============================
# = LOGGING. Sentencias SQL y parametros
# ===============================
#logging.level.org.hibernate.SQL=DEBUG
#logging.level.org.hibernate.type=TRACE`},

/* ---------- entidades ---------- */
"Cliente@1": { name:"Cliente.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Objects;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name="clientes")
public class Cliente {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nif")
    private String nif;

    @Column(name = "nombre")
    private String nombre;

    private String apellidos;

    @Column(name = "claveseguridad")
    private String claveSeguridad;

    private String email;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL,
              orphanRemoval = true, mappedBy = "cliente")
    @ToString.Exclude
    private Recomendacion recomendacion;

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null)
            return false;
        if (getClass() != obj.getClass())
            return false;
        Cliente other = (Cliente) obj;
        return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}`},

"Recomendacion@1": { name:"Recomendacion.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Objects;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name="recomendaciones")
public class Recomendacion {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    private String observaciones;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "idcliente")
    @ToString.Exclude
    private Cliente cliente;

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null)
            return false;
        if (getClass() != obj.getClass())
            return false;
        Recomendacion other = (Recomendacion) obj;
        return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}`},

/* ---------- repositorios ---------- */
"ClienteRepository@0": { name:"ClienteRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;

import com.example.demo.repository.entity.Cliente;

public interface ClienteRepository {

    List<Cliente> findAll();
    Cliente findById(Cliente cliente);
    void save(Cliente cliente);
    void delete(Cliente cliente);
}`},

"ClienteRepository@1": { name:"ClienteRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import jakarta.transaction.Transactional;

import com.example.demo.repository.entity.Cliente;

@Repository
@Transactional
public interface ClienteRepository extends JpaRepository<Cliente, Long>{

}`},

"RecomendacionRepository@1": { name:"RecomendacionRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Recomendacion;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface RecomendacionRepository extends JpaRepository<Recomendacion, Long>{

}`},

"ClienteServiceImpl@1": { name:"ClienteServiceImpl.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.repository.dao.ClienteRepository;
import com.example.demo.repository.entity.Cliente;

@Service
public class ClienteServiceImpl implements ClienteService{

  private static final Logger log = LoggerFactory.getLogger(ClienteServiceImpl.class);

  @Autowired
  private ClienteRepository clienteRepository;

  @Override
  public List<ClienteDTO> findAll() {
      log.info("ClienteServiceImpl - findAll: Lista de todos los cliente");

      List<ClienteDTO> listaClientesDTO = clienteRepository.findAll()
            .stream()
            .map(p->ClienteDTO.convertToDTO(p))
            .collect(Collectors.toList());

      return listaClientesDTO;
  }

  @Override
  public ClienteDTO findById(ClienteDTO clienteDTO) {
      log.info("ClienteServiceImpl - findById: Buscar cliente por id: " + clienteDTO.getId());

      Optional<Cliente> cliente = clienteRepository.findById(clienteDTO.getId());
      if(cliente.isPresent()) {
          clienteDTO = ClienteDTO.convertToDTO(cliente.get());
          return clienteDTO;
      }else {
          return null;
      }
  }

  @Override
  public void save(ClienteDTO clienteDTO) {
      log.info("ClienteServiceImpl - save: Salvamos el cliente: " + clienteDTO.toString());

      Cliente cliente = ClienteDTO.convertToEntity(clienteDTO);
      clienteRepository.save(cliente);
  }

  @Override
  public void delete(ClienteDTO clienteDTO) {
      log.info("ClienteServiceImpl - delete: Borramos el cliente: " + clienteDTO.getId());

      clienteRepository.deleteById(clienteDTO.getId());
  }
}`},

"clienteform": { name:"clienteform.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
<meta charset="UTF-8">
<title th:text="\${add} ? 'Nuevo cliente' : 'Actualizar cliente'"></title>
</head>
<body>
    <h1 th:text="\${add} ? 'Nuevo cliente' : 'Actualizar cliente'" />
    <br>
    <form th:action="@{/clientes/save}" th:object="\${clienteDTO}" method="POST">
        <table border="0">
           <tr th:if="\${clienteDTO.id}">
             <td>id</td><td>:</td>
             <td> <input type="text" th:field="*{id}" readonly/> </td>
           </tr>
           <tr>
             <td>Nombre</td><td>:</td>
             <td> <input type="text" th:field="*{nombre}" /> </td>
           </tr>
           <tr>
             <td>Apellidos</td><td>:</td>
             <td> <input type="text" th:field="*{apellidos}" /> </td>
           </tr>
           <tr>
             <td>NIF</td><td>:</td>
             <td> <input type="text" th:field="*{nif}" /> </td>
           </tr>
           <tr>
             <td>Correo electrónico</td><td>:</td>
             <td> <input type="text" th:field="*{email}" /> </td>
           </tr>
           <tr>
             <td>Clave seguridad</td><td>:</td>
             <td> <input type="text" th:field="*{claveSeguridad}" /> </td>
           </tr>
           <tr>
             <td>Recomendación</td><td>:</td>
             <td> <textarea th:field="*{recomendacionDTO.observaciones}" rows="4" cols="50" /> </td>
           </tr>

           <!-- Ocultamos el id de la recomendacion del cliente -->
           <input type="hidden" th:field="*{recomendacionDTO.id}">

       </table>
       <input type="submit" th:value="\${add} ? 'Nuevo' : 'Actualizar'" />
    </form>
    <br>
    <a th:href="@{/clientes}">Volver a la lista de clientes</a>
</body>
</html>`},

/* ---------- 1 a N : Cuenta ---------- */
"sqlCuentas": { name:"cuentas.sql", path:"MySQL Workbench · Query", lang:"sql", src:
`CREATE TABLE cuentas (
  id            BIGINT      NOT NULL AUTO_INCREMENT,
  banco         VARCHAR(45) NULL,
  sucursal      VARCHAR(45) NULL,
  dc            VARCHAR(45) NULL,
  numerocuenta  VARCHAR(45) NULL,
  saldoactual   FLOAT       NULL,
  idcliente     BIGINT      NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_cuentas_clientes
    FOREIGN KEY (idcliente) REFERENCES clientes (id)
);

-- Después cargamos el fichero datosCuentas.sql`},

"Cuenta@1": { name:"Cuenta.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "cuentas")
public class Cuenta {

    @Id
    @GeneratedValue( strategy=GenerationType.IDENTITY)
    private Long id;

    private String banco;
    private String sucursal;
    private String dc;

    @Column(name = "numerocuenta")
    private String numeroCuenta;

    @Column(name = "saldoactual")
    private float saldoActual;

    @Override
    public boolean equals(Object obj) {
      if (this == obj)
          return true;
      if (obj == null)
          return false;
      if (getClass() != obj.getClass())
          return false;
      Cuenta other = (Cuenta) obj;
      return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}`},

"Cuenta@2": { name:"Cuenta.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name = "cuentas")
public class Cuenta {

    @Id
    @GeneratedValue( strategy=GenerationType.IDENTITY)
    private Long id;

    private String banco;
    private String sucursal;
    private String dc;

    @Column(name = "numerocuenta")
    private String numeroCuenta;

    @Column(name = "saldoactual")
    private float saldoActual;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idcliente")
    @ToString.Exclude
    private Cliente cliente;

    @Override
    public boolean equals(Object obj) {
      if (this == obj)
          return true;
      if (obj == null)
          return false;
      if (getClass() != obj.getClass())
          return false;
      Cuenta other = (Cuenta) obj;
      return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}`},

"Cliente@2": { name:"Cliente.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name="clientes")
public class Cliente {

  @Id
  @GeneratedValue(strategy=GenerationType.IDENTITY)
  private Long id;

  @Column(name = "nif")
  private String nif;

  @Column(name = "nombre")
  private String nombre;

  private String apellidos;

  @Column(name = "claveseguridad")
  private String claveSeguridad;

  private String email;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL,
            orphanRemoval = true, mappedBy = "cliente")
  @ToString.Exclude
  private Recomendacion recomendacion;

  @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL, mappedBy = "cliente")
  @ToString.Exclude
  private List<Cuenta> listaCuentas;

  @Override
  public boolean equals(Object obj) {
      if (this == obj)
        return true;
      if (obj == null)
        return false;
      if (getClass() != obj.getClass())
        return false;
      Cliente other = (Cliente) obj;
      return Objects.equals(id, other.id);
  }

  @Override
  public int hashCode() {
      return Objects.hash(id);
  }

  public Cliente() {
      super();
      this.recomendacion = new Recomendacion();
      this.listaCuentas = new ArrayList<Cuenta>();
  }
}`},

"CuentaController@1": { name:"CuentaController.java", path:"com.example.demo.web.controller", lang:"java", src:
`package com.example.demo.web.controller;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.servlet.ModelAndView;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.model.dto.CuentaDTO;
import com.example.demo.service.ClienteService;
import com.example.demo.service.CuentaService;

@Controller
public class CuentaController {

    private static final Logger log = LoggerFactory.getLogger(CuentaController.class);

    @Autowired
    private CuentaService cuentaService;

    @Autowired
    private ClienteService clienteService;

    @GetMapping("/clientes/{idCliente}/cuentas")
    public ModelAndView findAllByCliente(@PathVariable Long idCliente) {

        log.info("ClienteController - findAll: Mostramos todos los clientes");

        // Obtenemos el cliente
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(idCliente);
        clienteDTO = clienteService.findById(clienteDTO);

        // Obtenemos la lista de cuentas
        List<CuentaDTO> listaCuentasDTO = cuentaService.findAllByCliente(clienteDTO);

        ModelAndView mav = new ModelAndView("cuentas");
        mav.addObject("clienteDTO", clienteDTO);
        mav.addObject("listaCuentasDTO", listaCuentasDTO);

        return mav;
    }
}`},

"CuentaRepository@1": { name:"CuentaRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cuenta;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface CuentaRepository extends JpaRepository<Cuenta, Long>{

    @Query(value = "SELECT * FROM cuentas WHERE idcliente = ?1", nativeQuery = true)
    public List<Cuenta> findAllByCliente(Long idCliente);
}`},

"CuentaRepository@2": { name:"CuentaRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cuenta;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface CuentaRepository extends JpaRepository<Cuenta, Long>{

    /*
    @Query(value = "SELECT * FROM cuentas WHERE idcliente = ?1", nativeQuery = true)
    public List<Cuenta> findAllByCliente(Long idCliente);
    */

    @Query(value = "SELECT * FROM cuentas WHERE idcliente = :idc", nativeQuery = true)
    public List<Cuenta> findAllByCliente(@Param("idc") Long idCliente);

}`},

"CuentaRepository@3": { name:"CuentaRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cuenta;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface CuentaRepository extends JpaRepository<Cuenta, Long>{

    /*
    @Query(value = "SELECT * FROM cuentas WHERE idcliente = ?1", nativeQuery = true)
    public List<Cuenta> findAllByCliente(Long idCliente);
    */

    /*
    @Query(value = "SELECT * FROM cuentas WHERE idcliente = :idc", nativeQuery = true)
    public List<Cuenta> findAllByCliente(@Param("idc") Long idCliente);
    */

    @Query(value = "SELECT c FROM Cuenta c WHERE c.cliente.id = :idc")
    public List<Cuenta> findAllByCliente(@Param("idc") Long idCliente);
}`},

"CuentaRepository@4": { name:"CuentaRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cuenta;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface CuentaRepository extends JpaRepository<Cuenta, Long>,
                                          CustomCuentaRepository{

    @Query(value = "SELECT c FROM Cuenta c WHERE c.cliente.id = :idc")
    public List<Cuenta> findAllByCliente(@Param("idc") Long idCliente);
}`},

"CuentaService@2": { name:"CuentaService.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.List;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.model.dto.CuentaDTO;

public interface CuentaService {

    public List<CuentaDTO> findAllByCliente(ClienteDTO clienteDTO);
    public void delete(CuentaDTO cuentaDTO);
    public void delete(CuentaDTO cuentaDTO, ClienteDTO clienteDTO);
}`},

"CuentaServiceImpl@2": { name:"CuentaServiceImpl.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.model.dto.CuentaDTO;
import com.example.demo.repository.dao.ClienteRepository;
import com.example.demo.repository.dao.CuentaRepository;
import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Cuenta;

@Service
public class CuentaServiceImpl implements CuentaService {

    private static final Logger log = LoggerFactory.getLogger(CuentaServiceImpl.class);

    @Autowired
    private CuentaRepository cuentaRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    @Override
    public List<CuentaDTO> findAllByCliente(ClienteDTO clienteDTO) {
        log.info("CuentaServiceImpl - findAllByCliente: " + clienteDTO.getId());

        List<CuentaDTO> listaCuentasDTO = new ArrayList<CuentaDTO>();
        for (Cuenta cuenta : cuentaRepository.findAllByCliente(clienteDTO.getId())) {
            listaCuentasDTO.add(CuentaDTO.convertToDTO(cuenta, clienteDTO));
        }
        return listaCuentasDTO;
    }

    // MÉTODO 1: borrado directo por id
    @Override
    public void delete(CuentaDTO cuentaDTO) {
        log.info("CuentaServiceImpl - delete: borramos la cuenta " + cuentaDTO.getId());

        cuentaRepository.deleteById(cuentaDTO.getId());
    }

    // MÉTODO 2: desvinculamos del padre y después borramos
    @Override
    public void delete(CuentaDTO cuentaDTO, ClienteDTO clienteDTO) {
        log.info("CuentaServiceImpl - delete: desvinculamos y borramos");

        Optional<Cliente> cliente = clienteRepository.findById(clienteDTO.getId());
        Optional<Cuenta>  cuenta  = cuentaRepository.findById(cuentaDTO.getId());

        if (cliente.isPresent() && cuenta.isPresent()) {
            // 1. Quitamos la cuenta de la lista del cliente
            cliente.get().getListaCuentas().remove(cuenta.get());
            // 2. Rompemos la referencia inversa
            cuenta.get().setCliente(null);
            // 3. Borramos la cuenta y salvamos el cliente
            cuentaRepository.delete(cuenta.get());
            clienteRepository.save(cliente.get());
        }
    }
}`},

"cuentasHtml": { name:"cuentas.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
<meta charset="UTF-8">
<title>Cuentas del cliente</title>
</head>
<body>
    <h1>Cuentas de <span th:text="\${clienteDTO.nombre} + ' ' + \${clienteDTO.apellidos}"></span></h1>

    <table border="1">
        <tr>
            <th>Banco</th><th>Sucursal</th><th>DC</th>
            <th>Número de cuenta</th><th>Saldo</th><th>Acciones</th>
        </tr>
        <tr th:each="cuenta : \${listaCuentasDTO}">
            <td th:text="\${cuenta.banco}"></td>
            <td th:text="\${cuenta.sucursal}"></td>
            <td th:text="\${cuenta.dc}"></td>
            <td th:text="\${cuenta.numeroCuenta}"></td>
            <td th:text="\${cuenta.saldoActual}"></td>
            <td>
                <a th:href="@{/clientes/{idc}/cuentas/{id}/delete
                   (idc=\${clienteDTO.id}, id=\${cuenta.id})}">Borrar</a>
            </td>
        </tr>
    </table>
    <br>
    <a th:href="@{/clientes}">Volver a la lista de clientes</a>
</body>
</html>`},

/* ---------- N a N ---------- */
"sqlDirecciones": { name:"direcciones.sql", path:"MySQL Workbench · Query", lang:"sql", src:
`CREATE TABLE direcciones (
  id           BIGINT       NOT NULL AUTO_INCREMENT,
  descripcion  VARCHAR(255) NULL,
  pais         VARCHAR(45)  NULL,
  cp           VARCHAR(10)  NULL,
  PRIMARY KEY (id)
);

CREATE TABLE clientesdirecciones (
  id           BIGINT NOT NULL AUTO_INCREMENT,
  idcliente    BIGINT NOT NULL,
  iddireccion  BIGINT NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_cd_clientes
    FOREIGN KEY (idcliente)   REFERENCES clientes (id),
  CONSTRAINT fk_cd_direcciones
    FOREIGN KEY (iddireccion) REFERENCES direcciones (id)
);

-- Cargamos datosDirecciones.sql y datosClientesDirecciones.sql`},

"Cliente@3": { name:"Cliente.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.persistence.JoinColumn;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name = "clientes")
public class Cliente {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "nif")
  private String nif;

  @Column(name = "nombre")
  private String nombre;

  private String apellidos;

  @Column(name = "claveseguridad")
  private String claveSeguridad;

  private String email;

  @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL,
            orphanRemoval = true, mappedBy = "cliente")
  @ToString.Exclude
  private Recomendacion recomendacion;

  @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL, mappedBy = "cliente")
  @ToString.Exclude
  private List<Cuenta> listaCuentas;

  @ManyToMany(fetch = FetchType.EAGER, cascade = { CascadeType.ALL })
  // Tabla que mantiene la relacion N-N
  @JoinTable(
        // Nombre de la tabla
        name = "clientesdirecciones",
        // columna que almacena el id de cliente en la tabla clientesdirecciones
        joinColumns = @JoinColumn(name = "idcliente"),
        // columna que almacena el id de la direccion en la tabla clientesdirecciones
        inverseJoinColumns = @JoinColumn(name = "iddireccion"))
  @ToString.Exclude
  private List<Direccion> listaDirecciones;

  @Override
  public boolean equals(Object obj) {
      if (this == obj)
        return true;
      if (obj == null)
        return false;
      if (getClass() != obj.getClass())
        return false;
      Cliente other = (Cliente) obj;
      return Objects.equals(id, other.id);
  }

  @Override
  public int hashCode() {
      return Objects.hash(id);
  }

  public Cliente() {
      super();
      this.recomendacion = new Recomendacion();
      this.listaCuentas = new ArrayList<Cuenta>();
      this.listaDirecciones = new ArrayList<Direccion>();
  }
}`},

"Direccion@1": { name:"Direccion.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name = "direcciones")
public class Direccion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String descripcion;
    private String pais;
    private String cp;

    @ManyToMany(cascade = { CascadeType.ALL }, mappedBy = "listaDirecciones")
    @ToString.Exclude
    private List<Cliente> listaClientes;

    public Direccion() {
        super();
        this.listaClientes = new ArrayList<Cliente>();
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
          return true;
        if (obj == null)
          return false;
        if (getClass() != obj.getClass())
          return false;
        Direccion other = (Direccion) obj;
        return Objects.equals(id, other.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}`},

"DireccionDTO@1": { name:"DireccionDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Direccion;

import lombok.Data;
import lombok.ToString;

@Data
public class DireccionDTO implements Serializable {

    private static final long serialVersionUID = 1L;
    private Long id;
    private String descripcion;
    private String pais;
    private String cp;
    @ToString.Exclude
    private List<ClienteDTO> listaClientesDTO;

    public static DireccionDTO convertToDTO(Direccion direccion, ClienteDTO clienteDTO) {
      DireccionDTO direccionDTO = new DireccionDTO();
      direccionDTO.setId(direccion.getId());
      direccionDTO.setDescripcion(direccion.getDescripcion());
      direccionDTO.setPais(direccion.getPais());
      direccionDTO.setCp(direccion.getCp());

      // No tiene sentido mapear todos los clientes que tiene la direccion, puesto que
      // al mapear cada cliente volveriamos a mapear sus direcciones, y así
      // sucesivamente.
      direccionDTO.getListaClientesDTO().add(clienteDTO);

      return direccionDTO;
    }

    public static Direccion convertToEntity(DireccionDTO direccionDTO, Cliente cliente) {
        Direccion direccion = new Direccion();
        direccion.setId(direccionDTO.getId());
        direccion.setDescripcion(direccionDTO.getDescripcion());
        direccion.setPais(direccionDTO.getPais());
        direccion.setCp(direccionDTO.getCp());

        // No tiene sentido mapear todos los clientes que tiene la direccion, puesto que
        // al mapear cada cliente volveriamos a mapear sus direcciones, y así
        // sucesivamente.
        direccion.getListaClientes().add(cliente);

        return direccion;
    }

    // Constructor vacio
    public DireccionDTO() {
        super();
        this.listaClientesDTO = new ArrayList<ClienteDTO>();
    }
}`},

"ClienteDireccion@1": { name:"ClienteDireccion.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Objects;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "clientesdirecciones")
public class ClienteDireccion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="idcliente")
    private Cliente cliente;

    @ManyToOne
    @JoinColumn(name="iddireccion")
    private Direccion direccion;

    // Generamos el equals() y el hashcode() seleccionando cliente y direccion, pero
    // modificaremos lo que genera automaticamente anyadiendole tanto a cliente como a
    // direccion el metodo getId(), ya que nos interesa comparar sus ids y obtener el
    // hashCode a partir de ellos.
    @Override
    public boolean equals(Object obj) {
        if (this == obj)
          return true;
        if (obj == null)
          return false;
        if (getClass() != obj.getClass())
          return false;
        ClienteDireccion other = (ClienteDireccion) obj;
        return Objects.equals(cliente.getId(), other.cliente.getId())
            && Objects.equals(direccion.getId(), other.direccion.getId());
    }

    @Override
    public int hashCode() {
        return Objects.hash(cliente.getId(), direccion.getId());
    }
}`},

"Cliente@4": { name:"Cliente.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.ToString;

@Data
@Entity
@Table(name = "clientes")
public class Cliente {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "nif")
  private String nif;

  @Column(name = "nombre")
  private String nombre;

  private String apellidos;

  @Column(name = "claveseguridad")
  private String claveSeguridad;

  private String email;

  @OneToOne(fetch = FetchType.EAGER, cascade = CascadeType.ALL,
            orphanRemoval = true, mappedBy = "cliente")
  @ToString.Exclude
  private Recomendacion recomendacion;

  /*
   * Mapeo de la lista de cuentas con List
  @OneToMany(fetch = FetchType.EAGER, cascade = CascadeType.ALL, mappedBy = "cliente")
  @ToString.Exclude
  private List<Cuenta> listaCuentas;
   */

  // Mapeo de la lista de cuentas con Set
  @OneToMany(fetch = FetchType.EAGER, cascade = CascadeType.ALL, mappedBy = "cliente")
  @ToString.Exclude
  private Set<Cuenta> listaCuentas;

  /*
  @ManyToMany(fetch = FetchType.EAGER, cascade = CascadeType.ALL)
  @JoinTable(
        name = "clientesdirecciones",
        joinColumns = @JoinColumn(name = "idcliente"),
        inverseJoinColumns = @JoinColumn(name = "iddireccion"))
  @ToString.Exclude
  private List<Direccion> listaDirecciones;
  */

  // Mapeo con la entidad ClienteDireccion con Set
  // IMPORTANTE: Poner a LAZY la relacion en este caso, ya que es la relacion N a N
  @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL, mappedBy = "cliente")
  @ToString.Exclude
  private Set<ClienteDireccion> listaClientesDirecciones;

  @Override
  public boolean equals(Object obj) {
      if (this == obj)
        return true;
      if (obj == null)
        return false;
      if (getClass() != obj.getClass())
        return false;
      Cliente other = (Cliente) obj;
      return Objects.equals(id, other.id);
  }

  @Override
  public int hashCode() {
      return Objects.hash(id);
  }

  public Cliente() {
      super();
      this.recomendacion = new Recomendacion();
      this.listaCuentas = new HashSet<Cuenta>();
      this.listaClientesDirecciones = new HashSet<ClienteDireccion>();
  }
}`},

/* ---------- Extendiendo los repositorios ---------- */
"CustomCuentaRepository": { name:"CustomCuentaRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import com.example.demo.repository.entity.Cuenta;

public interface CustomCuentaRepository {

    public void saveCustom(Cuenta cuenta);
}`},

"CustomCuentaRepositoryImpl": { name:"CustomCuentaRepositoryImpl.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Cuenta;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
@Transactional
public class CustomCuentaRepositoryImpl implements CustomCuentaRepository{

    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    private ClienteRepository clienteRepository;

    @Override
    public void saveCustom(Cuenta cuenta) {
         Optional<Cliente> cliente =
             clienteRepository.findById(cuenta.getCliente().getId());
         cuenta.setCliente(cliente.get());
         entityManager.persist(cuenta);
    }
}`},

"CuentaDTO@1": { name:"CuentaDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Cuenta;

import lombok.Data;
import lombok.ToString;

@Data
public class CuentaDTO implements Serializable{

    private static final long serialVersionUID = 1L;
    private Long id;
    private String banco;
    private String sucursal;
    private String dc;
    private String numeroCuenta;
    private float saldoActual;
    @ToString.Exclude
    private ClienteDTO clienteDTO;

    public static CuentaDTO convertToDTO(Cuenta cuenta, ClienteDTO clienteDTO) {
        CuentaDTO cuentaDTO = new CuentaDTO();
        cuentaDTO.setId(cuenta.getId());
        cuentaDTO.setBanco(cuenta.getBanco());
        cuentaDTO.setSucursal(cuenta.getSucursal());
        cuentaDTO.setDc(cuenta.getDc());
        cuentaDTO.setNumeroCuenta(cuenta.getNumeroCuenta());
        cuentaDTO.setSaldoActual(cuenta.getSaldoActual());
        cuentaDTO.setClienteDTO(clienteDTO);
        return cuentaDTO;
    }

    public static Cuenta convertToEntity(CuentaDTO cuentaDTO) {
        Cuenta cuenta = new Cuenta();
        cuenta.setId(cuentaDTO.getId());
        cuenta.setBanco(cuentaDTO.getBanco());
        cuenta.setSucursal(cuentaDTO.getSucursal());
        cuenta.setDc(cuentaDTO.getDc());
        cuenta.setNumeroCuenta(cuentaDTO.getNumeroCuenta());
        cuenta.setSaldoActual(cuentaDTO.getSaldoActual());

        // Comentado para evitar el error de referencias circulares:
        // el cliente se recupera en CustomCuentaRepositoryImpl.
        // cuenta.setCliente(ClienteDTO.convertToEntity(cuentaDTO.getClienteDTO()));

        return cuenta;
    }
}`},

/* ---------- fechas ---------- */
"sqlFechas": { name:"fechas.sql", path:"MySQL Workbench · Query", lang:"sql", src:
`ALTER TABLE clientesdirecciones
  ADD COLUMN fechaalta DATETIME NULL AFTER iddireccion;

-- La columna se crea vacía: le damos un valor por defecto
UPDATE clientesdirecciones SET fechaalta=now();

ALTER TABLE clientes
  ADD COLUMN fechanacimiento DATE NULL AFTER email;`},

"Cliente@5": { name:"Cliente.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Date;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

...

@Data
@Entity
@Table(name = "clientes")
public class Cliente {

...

    // Mapeo con la entidad ClienteDireccion con Set
    // IMPORTANTE: Poner a LAZY la relacion en este caso, ya que es la relacion N a N
    @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL, mappedBy = "cliente")
    @ToString.Exclude
    private Set<ClienteDireccion> listaClientesDirecciones;

    // Atributo que almacena la fecha de nacimiento
    @Temporal(TemporalType.DATE)
    @Column(name = "fechanacimiento")
    private Date fechaNacimiento;

...
}`},

"ClienteDireccion@2": { name:"ClienteDireccion.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import java.util.Date;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

...

@Data
@Entity
@Table(name = "clientesdirecciones")
public class ClienteDireccion {

    ...

    @ManyToOne
    @JoinColumn(name="iddireccion")
    @ToString.Exclude
    private Direccion direccion;

    @Column(name = "fechaalta")
    @Temporal(TemporalType.TIMESTAMP)
    private Date fechaAlta;

    ...
}`}

};

/* ===========================================================
   Estado de la base de datos demospringboot
   =========================================================== */
window.TABLES = {
  clientes: { cols:["id","nif","nombre","apellidos","claveseguridad","email"], pk:"id", rows:[
    ["1","44999594K","Keiko","Meadows","1732","meadowskeiko6933@icloud.net"],
    ["2","28553744Y","Whoopi","Phelps","4488","w-phelps@aol.ca"],
    ["3","25861374E","Hilary","Mcmahon","5418","hmcmahon6589@google.org"],
    ["4","12242423G","Hunter","Frederick","1332","h_frederick@icloud.edu"],
    ["5","51724739D","Diana","Dickerson","5053","d-dickerson5965@aol.net"],
    ["6","13176696D","Amber","Ramirez","2375","amber.ramirez6505@protonmail.org"],
    ["7","82568848H","Chava","Floyd","3011","cfloyd@hotmail.couk"],
    ["8","03768520L","Tatum","Walsh","2463","walsh_tatum2491@outlook.couk"],
    ["9","51976869H","Ezekiel","Woodard","2707","e-woodard@icloud.couk"],
    ["10","55172493N","Coby","Lester","9856","c-lester7681@hotmail.couk"],
    ["11","48037186R","Brielle","Howard","7848","b_howard@aol.com"],
    ["12","71227610F","Candace","Bates","4990","c-bates@google.org"],
    ["13","41124626J","Eagan","Carpenter","2060","e_carpenter9768@outlook.org"],
    ["14","86926685Y","Yvette","Slater","6646","yslater@google.edu"],
    ["15","18829162J","Heather","Abbott","9983","abbottheather@hotmail.org"],
    ["16","10159358C","Kessie","Rich","4285","k_rich804@google.net"],
    ["17","61816073X","Keelie","Forbes","1844","k-forbes1767@hotmail.com"],
    ["18","27682739N","Dale","Glass","2545","gdale@google.ca"],
    ["19","91124511M","Farrah","Farmer","5208","farrah-farmer6033@hotmail.com"],
    ["20","21865746E","Graham","Casey","6223","g.casey3482@google.com"]
  ] },
  clientesFecha: { label:"clientes", cols:["id","nif","nombre","apellidos","claveseguridad","email","fechanacimiento"], pk:"id", rows:[
    ["1","44999594K","Keiko","Meadows","1732","meadowskeiko6933@icloud.net","2023-01-03"],
    ["2","28553744Y","Whoopi","Phelps","4488","w-phelps@aol.ca","2023-01-12"],
    ["3","25861374E","Hilary","Mcmahon","5418","hmcmahon6589@google.org","2022-12-30"],
    ["4","12242423G","Hunter","Frederick","1332","h_frederick@icloud.edu","2023-01-20"],
    ["5","51724739D","Diana","Dickerson","5053","d-dickerson5965@aol.net","2023-01-05"],
    ["6","13176696D","Amber","Ramirez","2375","amber.ramirez6505@protonmail.org","NULL"],
    ["7","82568848H","Chava","Floyd","3011","cfloyd@hotmail.couk","2023-01-10"],
    ["8","03768520L","Tatum","Walsh","2463","walsh_tatum2491@outlook.couk","NULL"],
    ["9","51976869H","Ezekiel","Woodard","2707","e-woodard@icloud.couk","NULL"],
    ["10","55172493N","Coby","Lester","9856","c-lester7681@hotmail.couk","NULL"],
    ["11","48037186R","Brielle","Howard","7848","b_howard@aol.com","NULL"],
    ["12","71227610F","Candace","Bates","4990","c-bates@google.org","NULL"],
    ["13","41124626J","Eagan","Carpenter","2060","e_carpenter9768@outlook.org","NULL"],
    ["14","86926685Y","Yvette","Slater","6646","yslater@google.edu","NULL"],
    ["15","18829162J","Heather","Abbott","9983","abbottheather@hotmail.org","NULL"],
    ["16","10159358C","Kessie","Rich","4285","k_rich804@google.net","NULL"],
    ["17","61816073X","Keelie","Forbes","1844","k-forbes1767@hotmail.com","NULL"],
    ["18","27682739N","Dale","Glass","2545","gdale@google.ca","NULL"],
    ["19","91124511M","Farrah","Farmer","5208","farrah-farmer6033@hotmail.com","NULL"],
    ["20","21865746E","Graham","Casey","6223","g.casey3482@google.com","2022-08-31"]
  ] },
  recomendaciones: { cols:["id","observaciones","idcliente"], pk:"id", fk:{idcliente:"clientes"}, rows:[
    ["1","Quisque nonummy ipsum non arcu. Vivamus sit amet risus. Donec egestas. Aliquam nec","1"],
    ["2","Nullam velit dui, semper et, lacinia vitae,","2"],
    ["3","mi felis, adipiscing fringilla, porttitor vulputate, posuere vulputate, lacus. Cras interdum.","3"],
    ["4","diam at pretium aliquet, metus urna convallis","4"],
    ["5","Fusce fermentum fermentum arcu. Vestibulum ante ipsum primis in faucibus orci luctus et","5"],
    ["6","ligula tortor, dictum eu, placerat eget, venenatis a,","6"],
    ["7","ac nulla. In tincidunt congue turpis. In condimentum. Donec at arcu. Vestibulum ante","7"],
    ["8","ligula tortor, dictum eu, placerat eget, venenatis a, magna. Lorem ipsum dolor sit amet,","8"],
    ["9","molestie pharetra nibh. Aliquam ornare, libero at auctor ullamcorper, nisl arcu iaculis enim,","9"],
    ["10","sem eget massa. Suspendisse eleifend. Cras sed leo.","10"],
    ["11","velit. Sed malesuada augue ut lacus. Nulla tincidunt,","11"],
    ["12","netus et malesuada fames ac turpis egestas. Fusce","12"],
    ["13","vitae, sodales at, velit. Pellentesque ultricies dignissim lacus. Aliquam rutrum","13"],
    ["14","vitae sodales nisi magna sed dui. Fusce aliquam,","14"],
    ["15","hendrerit id, ante. Nunc mauris sapien, cursus in, hendrerit","15"],
    ["16","at, nisi. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Proin","16"],
    ["17","nisl arcu iaculis enim, sit amet ornare lectus justo eu arcu. Morbi sit amet","17"],
    ["18","mollis dui, in sodales elit","18"],
    ["19","facilisis lorem tristique aliquet. Phasellus fermentum convallis ligula. Donec luctus aliquet","19"],
    ["20","ornare placerat, orci lacus vestibulum lorem,","20"]
  ] },
  cuentas: { cols:["id","banco","sucursal","dc","numerocuenta","saldoactual","idcliente"], pk:"id", fk:{idcliente:"clientes"}, rows:[
    ["1","7324","8921","50","3279863463","14414.78","2"],
    ["2","5247","4648","76","8012450658","16035.84","2"],
    ["3","6503","8361","55","4492660132","10314.35","2"],
    ["4","7431","3431","37","2762860738","3747.64","4"],
    ["5","6525","7588","61","3225222173","23042.45","2"],
    ["6","1854","6256","50","0135102313","3713.53","3"],
    ["7","8633","6242","73","5645896216","997.68","4"],
    ["8","2115","0565","16","5883977077","5919.57","4"],
    ["9","5139","8867","98","2171775812","14492.19","2"],
    ["10","8386","0266","50","9885779522","4738.74","1"],
    ["11","6789","3715","63","2199081317","4258.32","1"],
    ["12","3380","2833","12","3726171683","1463.33","3"],
    ["13","9985","5977","77","8986259446","4838.85","3"],
    ["14","5587","6788","34","7706192777","4673.03","5"],
    ["15","8376","4482","08","0823513582","15284.94","4"],
    ["16","6685","8760","98","2717322537","4690.04","3"],
    ["17","0428","8016","65","6081235627","11759.79","4"],
    ["18","3950","6497","86","6448798950","12404.37","4"],
    ["19","2484","3138","53","6389755885","21733.18","5"],
    ["20","3018","4318","35","5284872370","277.81","1"],
    ["21","6801","2438","17","5428117294","1015.10","9"],
    ["22","8858","9133","12","7188054849","3989.94","9"],
    ["23","5832","9724","83","6513413315","5699.01","7"],
    ["24","2900","4122","86","7540817458","8057.13","10"],
    ["25","2146","6447","44","5413826986","818.82","10"],
    ["26","8622","3652","35","8477533415","1918.74","8"],
    ["27","2385","3476","47","4862155636","35291.86","7"],
    ["28","6046","1995","44","8045327684","3317.29","6"],
    ["29","4056","6608","61","6162280121","16974.57","9"],
    ["30","4654","7458","63","3781616582","3825.93","8"],
    ["31","6715","2614","46","6344426358","8973.20","8"],
    ["32","5551","5269","86","5474846384","5732.95","8"],
    ["33","4221","9447","34","4517758671","18268.36","9"],
    ["34","4734","2038","44","1112026302","2318.58","9"],
    ["35","7311","8161","74","6287165832","2360.29","7"],
    ["36","4513","6589","17","9202881622","26846.59","9"],
    ["37","6412","7043","50","5913644254","11826.62","6"],
    ["38","9645","2578","76","6920843777","32272.30","10"],
    ["39","1868","7713","76","1115841464","1622.80","9"],
    ["40","4826","6888","37","2054668818","7121.95","10"],
    ["41","6801","2438","17","5428117294","1015.10","15"],
    ["42","8858","9133","12","7188054849","3989.94","12"],
    ["43","5832","9724","83","6513413315","5699.01","15"],
    ["44","2900","4122","86","7540817458","8057.13","14"],
    ["45","2146","6447","44","5413826986","818.82","12"],
    ["46","8622","3652","35","8477533415","1918.74","13"],
    ["47","2385","3476","47","4862155636","35291.86","11"],
    ["48","6046","1995","44","8045327684","3317.29","11"],
    ["49","4056","6608","61","6162280121","16974.57","14"],
    ["50","4654","7458","63","3781616582","3825.93","13"],
    ["51","6715","2614","46","6344426358","8973.20","14"],
    ["52","5551","5269","86","5474846384","5732.95","12"],
    ["53","4221","9447","34","4517758671","18268.36","12"],
    ["54","4734","2038","44","1112026302","2318.58","14"],
    ["55","7311","8161","74","6287165832","2360.29","12"],
    ["56","4513","6589","17","9202881622","26846.59","13"],
    ["57","6412","7043","50","5913644254","11826.62","15"],
    ["58","9645","2578","76","6920843777","32272.30","14"],
    ["59","1868","7713","76","1115841464","1622.80","11"],
    ["60","4826","6888","37","2054668818","7121.95","13"],
    ["61","5135","2981","58","3254876814","2092.23","19"],
    ["62","4555","9345","67","3563339472","975.88","16"],
    ["63","7795","3185","81","7154365519","5004.85","16"],
    ["64","8062","1855","78","4646879195","4692.27","18"],
    ["65","2616","6328","26","6671866375","8199.72","20"],
    ["66","2881","1372","71","9818316121","355.46","17"],
    ["67","1522","4918","44","4467464216","9828.49","18"],
    ["68","4871","3346","38","7866448990","18163.38","16"],
    ["69","2553","0205","88","3415671625","4731.88","17"],
    ["70","8454","5325","28","1276682987","7372.49","17"],
    ["71","1887","5971","44","6676384451","5967.51","17"],
    ["72","0762","2946","74","5533736273","5896.77","20"],
    ["73","3753","7468","38","3585483713","6597.06","18"],
    ["74","6519","4911","06","9021237656","12692.60","17"],
    ["75","7356","2657","19","8846914636","4304.45","18"],
    ["76","4147","7250","67","1355557617","10400.31","18"],
    ["77","9237","3724","62","6456388138","12303.82","16"],
    ["78","8238","1435","86","4001284223","7925.90","17"],
    ["79","4125","1721","05","0045452157","32134.78","17"],
    ["80","8834","0640","83","8077554878","6674.63","17"]
  ] },
  direcciones: { cols:["id","descripcion","pais","cp"], pk:"id", rows:[
    ["1","Ap #838-4348 Eros. St.","Nigeria","92977"],
    ["2","333-9796 Sem, Rd.","Ireland","17221"],
    ["3","Ap #282-2375 Donec Street","Austria","35795"],
    ["4","324-493 Elit, Ave","Netherlands","49569"],
    ["5","Ap #263-7963 Suspendisse Av.","Nigeria","11982"],
    ["6","204-4479 Nullam Rd.","Germany","84777"],
    ["7","7013 Adipiscing St.","Nigeria","14219"],
    ["8","6194 In Rd.","Austria","54458"],
    ["9","309-9174 Sed Rd.","Vietnam","16664"],
    ["10","600-7639 Ut, Road","Philippines","41663"],
    ["11","Ap #250-4150 Donec St.","Indonesia","55825"],
    ["12","9297 Duis Rd.","United States","61856"],
    ["13","511-9481 Interdum. St.","Ireland","58771"],
    ["14","Ap #796-3301 Molestie Av.","Mexico","77274"],
    ["15","Ap #327-6294 Integer Av.","Spain","51172"],
    ["16","Ap #939-819 Vestibulum Road","Ireland","82605"],
    ["17","Ap #607-5810 Erat Avenue","France","14143"],
    ["18","P.O. Box 670, 5307 Praesent Ave","Norway","61948"],
    ["19","739 Netus Avenue","Costa Rica","86318"],
    ["20","347-5338 Phasellus St.","Germany","22612"],
    ["21","906-9945 Laoreet Avenue","Sweden","28139"],
    ["22","508-8419 Sit Avenue","Spain","46636"],
    ["23","Ap #954-2658 Consequat, Rd.","Germany","14564"],
    ["24","Ap #268-2308 Quisque St.","Brazil","29247"],
    ["25","815-2232 Nullam Ave","South Korea","46310"],
    ["26","Ap #506-3026 Velit Av.","Norway","81861"],
    ["27","Ap #185-7332 Dui Av.","Germany","65782"],
    ["28","P.O. Box 501, 2438 Sodales Av.","China","73726"],
    ["29","Ap #775-2327 Fusce Rd.","South Korea","22575"],
    ["30","291-7517 Lobortis Street","Italy","50085"],
    ["31","P.O. Box 371, 3363 Suspendisse Avenue","Singapore","33421"],
    ["32","900-5693 Pellentesque St.","Germany","21414"],
    ["33","P.O. Box 419, 6772 Sagittis Street","Costa Rica","73828"],
    ["34","998-8166 Vel, Street","Colombia","49677"],
    ["35","894-6620 Odio. Av.","New Zealand","83819"],
    ["36","4511 Lorem Rd.","Germany","78465"],
    ["37","Ap #176-9738 Phasellus Rd.","Poland","22001"],
    ["38","9890 Nec Av.","Austria","83496"],
    ["39","4631 Pellentesque. Ave","South Korea","95732"],
    ["40","103-5022 Donec St.","Russian Federation","05878"],
    ["41","238-733 Aenean Road","Turkey","38880"],
    ["42","3258 Ullamcorper Avenue","Indonesia","53851"],
    ["43","Ap #270-8384 Mollis St.","India","17133"],
    ["44","909-3129 Nulla Street","Singapore","61244"],
    ["45","1399 Non, Av.","United States","47167"],
    ["46","Ap #127-8719 Quis Avenue","Turkey","87532"],
    ["47","2479 Sapien. St.","Sweden","91561"],
    ["48","P.O. Box 548, 7423 Vel, Av.","Philippines","09759"],
    ["49","873-770 Gravida. Av.","Nigeria","73466"],
    ["50","Ap #824-7037 Fames St.","Pakistan","77714"],
    ["51","Ap #676-3278 Metus. St.","Chile","80276"],
    ["52","P.O. Box 875, 2659 Donec St.","Mexico","88382"],
    ["53","676-3884 Leo. St.","South Korea","65421"],
    ["54","105-7385 Volutpat. Street","Turkey","83339"],
    ["55","Ap #293-8191 Donec Avenue","Spain","54586"],
    ["56","5602 Aliquet Av.","Brazil","47216"],
    ["57","Ap #608-6296 Scelerisque Ave","Germany","66585"],
    ["58","528-148 Consectetuer Avenue","Norway","33285"],
    ["59","Ap #443-9053 Nulla. Rd.","Pakistan","71042"],
    ["60","212-4072 Cursus Rd.","Chile","11687"],
    ["61","582-1013 Magna Road","China","27752"],
    ["62","928-6933 Eleifend, St.","South Korea","65717"],
    ["63","8407 Natoque Av.","Poland","34444"],
    ["64","418-9258 Nec St.","South Africa","34213"],
    ["65","Ap #750-8336 Arcu Rd.","Brazil","76747"],
    ["66","613-6503 Mauris Road","Poland","58861"],
    ["67","Ap #414-8760 Nibh Av.","Spain","23878"],
    ["68","956-974 Erat. Avenue","Singapore","58331"],
    ["69","509-5131 Feugiat Rd.","Spain","65593"],
    ["70","Ap #382-5932 Gravida. Avenue","Turkey","79545"],
    ["71","4818 Sapien Street","Netherlands","42226"],
    ["72","Ap #359-9989 Tortor. Road","Italy","82767"],
    ["73","P.O. Box 955, 1773 Neque Av.","Canada","22793"],
    ["74","5150 Eros Avenue","Peru","72955"],
    ["75","P.O. Box 223, 8796 Magna. St.","Indonesia","22661"],
    ["76","P.O. Box 489, 4632 Nulla. Avenue","Ukraine","38571"],
    ["77","530-9117 Metus Avenue","Peru","74509"],
    ["78","Ap #248-3123 Amet, Avenue","Norway","32732"],
    ["79","Ap #817-7092 Dolor. Av.","Nigeria","13198"],
    ["80","Ap #709-4277 Interdum St.","Colombia","72762"]
  ] },
  clientesdirecciones: { cols:["id","idcliente","iddireccion"], pk:"id", fk:{idcliente:"clientes", iddireccion:"direcciones"}, rows:[
    ["125","2","15"],
    ["66","2","27"],
    ["14","2","28"],
    ["21","2","30"],
    ["63","2","41"],
    ["139","2","46"],
    ["17","2","61"],
    ["59","2","72"],
    ["131","2","79"],
    ["2","3","20"],
    ["24","3","21"],
    ["119","3","34"],
    ["70","3","50"],
    ["62","3","53"],
    ["12","3","54"],
    ["37","3","72"],
    ["140","4","7"],
    ["141","4","24"],
    ["142","4","43"],
    ["143","4","70"],
    ["144","4","71"],
    ["94","5","3"],
    ["50","5","6"],
    ["132","5","13"],
    ["100","5","21"],
    ["74","5","37"],
    ["117","5","41"],
    ["43","5","43"],
    ["40","5","46"],
    ["58","5","48"],
    ["4","5","64"],
    ["57","5","76"],
    ["118","5","77"],
    ["35","6","1"],
    ["81","6","18"],
    ["98","6","35"],
    ["120","6","41"],
    ["101","6","75"],
    ["107","6","79"],
    ["126","7","3"],
    ["123","7","56"],
    ["64","7","76"],
    ["130","8","25"],
    ["135","8","30"],
    ["115","8","56"],
    ["105","8","57"],
    ["5","9","6"],
    ["87","9","8"],
    ["3","9","26"],
    ["42","9","27"],
    ["110","9","40"],
    ["99","9","50"],
    ["16","9","64"],
    ["73","9","66"],
    ["134","10","5"],
    ["116","10","6"],
    ["85","10","11"],
    ["109","10","12"],
    ["41","10","14"],
    ["34","10","16"],
    ["22","10","22"],
    ["51","10","31"],
    ["52","10","45"],
    ["136","10","69"],
    ["80","10","70"],
    ["82","11","22"],
    ["28","11","47"],
    ["78","11","51"],
    ["129","11","53"],
    ["36","11","74"],
    ["108","12","6"],
    ["15","12","8"],
    ["86","12","9"],
    ["61","12","11"],
    ["30","12","21"],
    ["53","12","22"],
    ["75","12","30"],
    ["49","12","31"],
    ["65","12","42"],
    ["71","12","52"],
    ["38","12","56"],
    ["31","12","57"],
    ["104","13","10"],
    ["11","13","28"],
    ["93","13","30"],
    ["114","13","48"],
    ["23","13","51"],
    ["83","13","76"],
    ["18","14","12"],
    ["13","14","18"],
    ["29","14","29"],
    ["8","14","61"],
    ["92","14","62"],
    ["33","15","5"],
    ["96","15","8"],
    ["48","15","24"],
    ["45","15","37"],
    ["68","15","44"],
    ["72","15","57"],
    ["122","15","68"],
    ["138","15","78"],
    ["84","16","6"],
    ["60","16","9"],
    ["25","16","13"],
    ["69","16","21"],
    ["39","16","23"],
    ["91","16","61"],
    ["127","16","73"],
    ["32","17","10"],
    ["90","17","11"],
    ["20","17","14"],
    ["137","17","17"],
    ["44","17","29"],
    ["26","17","36"],
    ["1","17","44"],
    ["106","17","47"],
    ["124","17","54"],
    ["113","17","62"],
    ["46","17","63"],
    ["19","17","75"],
    ["102","18","20"],
    ["7","18","37"],
    ["88","18","78"],
    ["47","19","18"],
    ["56","19","35"],
    ["97","19","38"],
    ["9","19","41"],
    ["111","19","51"],
    ["67","19","52"],
    ["128","19","67"],
    ["133","19","77"],
    ["112","19","79"],
    ["27","20","33"],
    ["103","20","40"],
    ["121","20","55"]
  ] },
  clientesdireccionesFecha: { label:"clientesdirecciones", cols:["id","idcliente","iddireccion","fechaalta"], pk:"id", fk:{idcliente:"clientes", iddireccion:"direcciones"}, rows:[
    ["125","2","15","2023-01-10 23:14:02"],
    ["66","2","27","2023-01-10 23:14:02"],
    ["14","2","28","2023-01-10 23:14:02"],
    ["21","2","30","2023-01-10 23:14:02"],
    ["63","2","41","2023-01-10 23:14:02"],
    ["139","2","46","2023-01-10 23:14:02"],
    ["17","2","61","2023-01-10 23:14:02"],
    ["59","2","72","2023-01-10 23:14:02"],
    ["131","2","79","2023-01-10 23:14:02"],
    ["2","3","20","2023-01-10 23:14:02"],
    ["24","3","21","2023-01-10 23:14:02"],
    ["119","3","34","2023-01-10 23:14:02"],
    ["70","3","50","2023-01-10 23:14:02"],
    ["62","3","53","2023-01-10 23:14:02"],
    ["12","3","54","2023-01-10 23:14:02"],
    ["37","3","72","2023-01-10 23:14:02"],
    ["140","4","7","2023-01-10 23:14:02"],
    ["141","4","24","2023-01-10 23:14:02"],
    ["142","4","43","2023-01-10 23:14:02"],
    ["143","4","70","2023-01-10 23:14:02"],
    ["144","4","71","2023-01-10 23:14:02"],
    ["94","5","3","2023-01-10 23:14:02"],
    ["50","5","6","2023-01-10 23:14:02"],
    ["132","5","13","2023-01-10 23:14:02"],
    ["100","5","21","2023-01-10 23:14:02"],
    ["74","5","37","2023-01-10 23:14:02"],
    ["117","5","41","2023-01-10 23:14:02"],
    ["43","5","43","2023-01-10 23:14:02"],
    ["40","5","46","2023-01-10 23:14:02"],
    ["58","5","48","2023-01-10 23:14:02"],
    ["4","5","64","2023-01-10 23:14:02"],
    ["57","5","76","2023-01-10 23:14:02"],
    ["118","5","77","2023-01-10 23:14:02"],
    ["35","6","1","2023-01-10 23:14:02"],
    ["81","6","18","2023-01-10 23:14:02"],
    ["98","6","35","2023-01-10 23:14:02"],
    ["120","6","41","2023-01-10 23:14:02"],
    ["101","6","75","2023-01-10 23:14:02"],
    ["107","6","79","2023-01-10 23:14:02"],
    ["126","7","3","2023-01-10 23:14:02"],
    ["123","7","56","2023-01-10 23:14:02"],
    ["64","7","76","2023-01-10 23:14:02"],
    ["130","8","25","2023-01-10 23:14:02"],
    ["135","8","30","2023-01-10 23:14:02"],
    ["115","8","56","2023-01-10 23:14:02"],
    ["105","8","57","2023-01-10 23:14:02"],
    ["5","9","6","2023-01-10 23:14:02"],
    ["87","9","8","2023-01-10 23:14:02"],
    ["3","9","26","2023-01-10 23:14:02"],
    ["42","9","27","2023-01-10 23:14:02"],
    ["110","9","40","2023-01-10 23:14:02"],
    ["99","9","50","2023-01-10 23:14:02"],
    ["16","9","64","2023-01-10 23:14:02"],
    ["73","9","66","2023-01-10 23:14:02"],
    ["134","10","5","2023-01-10 23:14:02"],
    ["116","10","6","2023-01-10 23:14:02"],
    ["85","10","11","2023-01-10 23:14:02"],
    ["109","10","12","2023-01-10 23:14:02"],
    ["41","10","14","2023-01-10 23:14:02"],
    ["34","10","16","2023-01-10 23:14:02"],
    ["22","10","22","2023-01-10 23:14:02"],
    ["51","10","31","2023-01-10 23:14:02"],
    ["52","10","45","2023-01-10 23:14:02"],
    ["136","10","69","2023-01-10 23:14:02"],
    ["80","10","70","2023-01-10 23:14:02"],
    ["82","11","22","2023-01-10 23:14:02"],
    ["28","11","47","2023-01-10 23:14:02"],
    ["78","11","51","2023-01-10 23:14:02"],
    ["129","11","53","2023-01-10 23:14:02"],
    ["36","11","74","2023-01-10 23:14:02"],
    ["108","12","6","2023-01-10 23:14:02"],
    ["15","12","8","2023-01-10 23:14:02"],
    ["86","12","9","2023-01-10 23:14:02"],
    ["61","12","11","2023-01-10 23:14:02"],
    ["30","12","21","2023-01-10 23:14:02"],
    ["53","12","22","2023-01-10 23:14:02"],
    ["75","12","30","2023-01-10 23:14:02"],
    ["49","12","31","2023-01-10 23:14:02"],
    ["65","12","42","2023-01-10 23:14:02"],
    ["71","12","52","2023-01-10 23:14:02"],
    ["38","12","56","2023-01-10 23:14:02"],
    ["31","12","57","2023-01-10 23:14:02"],
    ["104","13","10","2023-01-10 23:14:02"],
    ["11","13","28","2023-01-10 23:14:02"],
    ["93","13","30","2023-01-10 23:14:02"],
    ["114","13","48","2023-01-10 23:14:02"],
    ["23","13","51","2023-01-10 23:14:02"],
    ["83","13","76","2023-01-10 23:14:02"],
    ["18","14","12","2023-01-10 23:14:02"],
    ["13","14","18","2023-01-10 23:14:02"],
    ["29","14","29","2023-01-10 23:14:02"],
    ["8","14","61","2023-01-10 23:14:02"],
    ["92","14","62","2023-01-10 23:14:02"],
    ["33","15","5","2023-01-10 23:14:02"],
    ["96","15","8","2023-01-10 23:14:02"],
    ["48","15","24","2023-01-10 23:14:02"],
    ["45","15","37","2023-01-10 23:14:02"],
    ["68","15","44","2023-01-10 23:14:02"],
    ["72","15","57","2023-01-10 23:14:02"],
    ["122","15","68","2023-01-10 23:14:02"],
    ["138","15","78","2023-01-10 23:14:02"],
    ["84","16","6","2023-01-10 23:14:02"],
    ["60","16","9","2023-01-10 23:14:02"],
    ["25","16","13","2023-01-10 23:14:02"],
    ["69","16","21","2023-01-10 23:14:02"],
    ["39","16","23","2023-01-10 23:14:02"],
    ["91","16","61","2023-01-10 23:14:02"],
    ["127","16","73","2023-01-10 23:14:02"],
    ["32","17","10","2023-01-10 23:14:02"],
    ["90","17","11","2023-01-10 23:14:02"],
    ["20","17","14","2023-01-10 23:14:02"],
    ["137","17","17","2023-01-10 23:14:02"],
    ["44","17","29","2023-01-10 23:14:02"],
    ["26","17","36","2023-01-10 23:14:02"],
    ["1","17","44","2023-01-10 23:14:02"],
    ["106","17","47","2023-01-10 23:14:02"],
    ["124","17","54","2023-01-10 23:14:02"],
    ["113","17","62","2023-01-10 23:14:02"],
    ["46","17","63","2023-01-10 23:14:02"],
    ["19","17","75","2023-01-10 23:14:02"],
    ["102","18","20","2023-01-10 23:14:02"],
    ["7","18","37","2023-01-10 23:14:02"],
    ["88","18","78","2023-01-10 23:14:02"],
    ["47","19","18","2023-01-10 23:14:02"],
    ["56","19","35","2023-01-10 23:14:02"],
    ["97","19","38","2023-01-10 23:14:02"],
    ["9","19","41","2023-01-10 23:14:02"],
    ["111","19","51","2023-01-10 23:14:02"],
    ["67","19","52","2023-01-10 23:14:02"],
    ["128","19","67","2023-01-10 23:14:02"],
    ["133","19","77","2023-01-10 23:14:02"],
    ["112","19","79","2023-01-10 23:14:02"],
    ["27","20","33","2023-01-10 23:14:02"],
    ["103","20","40","2023-01-10 23:14:02"],
    ["121","20","55","2023-01-10 23:14:02"]
  ] }
};
