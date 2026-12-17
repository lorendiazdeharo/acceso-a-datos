/* ===========================================================
   Ficheros del proyecto que no protagonizan ningún paso,
   pero que se pueden abrir desde el Package Explorer.
   =========================================================== */
Object.assign(window.CODE, {

"Demo6Application": { name:"Demo6Application.java", path:"com.example.demo", lang:"java", src:
`package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Demo6Application {

    public static void main(String[] args) {
        SpringApplication.run(Demo6Application.class, args);
    }
}`},

"ClienteDTO": { name:"ClienteDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Recomendacion;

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

    // Entidad -> DTO
    public static ClienteDTO convertToDTO(Cliente cliente) {
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(cliente.getId());
        clienteDTO.setNif(cliente.getNif());
        clienteDTO.setNombre(cliente.getNombre());
        clienteDTO.setApellidos(cliente.getApellidos());
        clienteDTO.setClaveSeguridad(cliente.getClaveSeguridad());
        clienteDTO.setEmail(cliente.getEmail());

        if (cliente.getRecomendacion() != null) {
            clienteDTO.getRecomendacionDTO()
                      .setId(cliente.getRecomendacion().getId());
            clienteDTO.getRecomendacionDTO()
                      .setObservaciones(cliente.getRecomendacion().getObservaciones());
        }
        return clienteDTO;
    }

    // DTO -> Entidad
    public static Cliente convertToEntity(ClienteDTO clienteDTO) {
        Cliente cliente = new Cliente();
        cliente.setId(clienteDTO.getId());
        cliente.setNif(clienteDTO.getNif());
        cliente.setNombre(clienteDTO.getNombre());
        cliente.setApellidos(clienteDTO.getApellidos());
        cliente.setClaveSeguridad(clienteDTO.getClaveSeguridad());
        cliente.setEmail(clienteDTO.getEmail());

        Recomendacion recomendacion = cliente.getRecomendacion();
        recomendacion.setId(clienteDTO.getRecomendacionDTO().getId());
        recomendacion.setObservaciones(clienteDTO.getRecomendacionDTO().getObservaciones());
        // Cerramos la relación por los dos lados
        recomendacion.setCliente(cliente);

        return cliente;
    }

    public ClienteDTO() {
        super();
        this.recomendacionDTO = new RecomendacionDTO();
    }
}`},

"RecomendacionDTO": { name:"RecomendacionDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import lombok.Data;
import lombok.ToString;

@Data
public class RecomendacionDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;
    private String observaciones;

    @ToString.Exclude
    private ClienteDTO clienteDTO;
}`},

"ClienteRepositoryImpl": { name:"ClienteRepositoryImpl.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cliente;

/*
 * ATENCIÓN: esta clase es la de la unidad anterior.
 * El origen de datos era un ArrayList estático en memoria.
 *
 * Al pasar a JPA se BORRA: JpaRepository ya trae todos
 * estos métodos implementados y no hay nada que escribir.
 */
@Repository
public class ClienteRepositoryImpl implements ClienteRepository {

    private List<Cliente> listaClientes = new ArrayList<Cliente>();

    @Override
    public List<Cliente> findAll() {
        return listaClientes;
    }

    @Override
    public Cliente findById(Cliente cliente) {
        for (Cliente c : listaClientes) {
            if (c.getId().equals(cliente.getId()))
                return c;
        }
        return null;
    }

    @Override
    public void save(Cliente cliente) {
        if (cliente.getId() == null) {
            cliente.setId(Long.valueOf(listaClientes.size() + 1));
            listaClientes.add(cliente);
        } else {
            int pos = listaClientes.indexOf(cliente);
            listaClientes.set(pos, cliente);
        }
    }

    @Override
    public void delete(Cliente cliente) {
        listaClientes.remove(cliente);
    }
}`},

"ClienteService": { name:"ClienteService.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.List;

import com.example.demo.model.dto.ClienteDTO;

public interface ClienteService {

    public List<ClienteDTO> findAll();
    public ClienteDTO findById(ClienteDTO clienteDTO);
    public void save(ClienteDTO clienteDTO);
    public void delete(ClienteDTO clienteDTO);
}`},

"ClienteController": { name:"ClienteController.java", path:"com.example.demo.web.controller", lang:"java", src:
`package com.example.demo.web.controller;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.ModelAndView;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.service.ClienteService;

@Controller
public class ClienteController {

    private static final Logger log = LoggerFactory.getLogger(ClienteController.class);

    @Autowired
    private ClienteService clienteService;

    @GetMapping("/clientes")
    public ModelAndView findAll() {
        log.info("ClienteController - findAll: Mostramos todos los clientes");

        List<ClienteDTO> listaClientesDTO = clienteService.findAll();

        ModelAndView mav = new ModelAndView("clientes");
        mav.addObject("listaClientesDTO", listaClientesDTO);
        return mav;
    }

    @GetMapping("/clientes/{id}")
    public ModelAndView findById(@PathVariable Long id) {
        log.info("ClienteController - findById: " + id);

        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(id);
        clienteDTO = clienteService.findById(clienteDTO);

        ModelAndView mav = new ModelAndView("clienteshow");
        mav.addObject("clienteDTO", clienteDTO);
        return mav;
    }

    @GetMapping("/clientes/add")
    public ModelAndView add() {
        ModelAndView mav = new ModelAndView("clienteform");
        mav.addObject("clienteDTO", new ClienteDTO());
        mav.addObject("add", true);
        return mav;
    }

    @GetMapping("/clientes/{id}/edit")
    public ModelAndView edit(@PathVariable Long id) {
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(id);
        clienteDTO = clienteService.findById(clienteDTO);

        ModelAndView mav = new ModelAndView("clienteform");
        mav.addObject("clienteDTO", clienteDTO);
        mav.addObject("add", false);
        return mav;
    }

    @PostMapping("/clientes/save")
    public ModelAndView save(@ModelAttribute("clienteDTO") ClienteDTO clienteDTO) {
        log.info("ClienteController - save: " + clienteDTO.toString());

        clienteService.save(clienteDTO);
        return new ModelAndView("redirect:/clientes");
    }

    @GetMapping("/clientes/{id}/delete")
    public ModelAndView delete(@PathVariable Long id) {
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(id);
        clienteService.delete(clienteDTO);

        return new ModelAndView("redirect:/clientes");
    }
}`},

"DireccionRepository": { name:"DireccionRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Direccion;

import jakarta.transaction.Transactional;

@Repository
@Transactional
public interface DireccionRepository extends JpaRepository<Direccion, Long>{

}`},

"DireccionService": { name:"DireccionService.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.List;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.model.dto.DireccionDTO;

public interface DireccionService {

    public List<DireccionDTO> findAllByCliente(ClienteDTO clienteDTO);
    public void save(DireccionDTO direccionDTO, ClienteDTO clienteDTO);
    public void delete(DireccionDTO direccionDTO, ClienteDTO clienteDTO);
}`},

"DireccionServiceImpl": { name:"DireccionServiceImpl.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.model.dto.DireccionDTO;
import com.example.demo.repository.dao.ClienteRepository;
import com.example.demo.repository.dao.DireccionRepository;
import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Direccion;

@Service
public class DireccionServiceImpl implements DireccionService {

    private static final Logger log = LoggerFactory.getLogger(DireccionServiceImpl.class);

    @Autowired
    private DireccionRepository direccionRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    @Override
    public List<DireccionDTO> findAllByCliente(ClienteDTO clienteDTO) {
        log.info("DireccionServiceImpl - findAllByCliente: " + clienteDTO.getId());

        List<DireccionDTO> listaDireccionesDTO = new ArrayList<DireccionDTO>();

        Optional<Cliente> cliente = clienteRepository.findById(clienteDTO.getId());
        if (cliente.isPresent()) {
            // Navegamos por la relación: no hace falta consulta propia
            for (Direccion direccion : cliente.get().getListaDirecciones()) {
                listaDireccionesDTO.add(DireccionDTO.convertToDTO(direccion, clienteDTO));
            }
        }
        return listaDireccionesDTO;
    }

    @Override
    public void save(DireccionDTO direccionDTO, ClienteDTO clienteDTO) {
        log.info("DireccionServiceImpl - save");

        Optional<Cliente> cliente = clienteRepository.findById(clienteDTO.getId());
        if (cliente.isPresent()) {
            Direccion direccion = DireccionDTO.convertToEntity(direccionDTO, cliente.get());
            // Cerramos la relación por los dos lados
            cliente.get().getListaDirecciones().add(direccion);
            direccionRepository.save(direccion);
        }
    }

    @Override
    public void delete(DireccionDTO direccionDTO, ClienteDTO clienteDTO) {
        log.info("DireccionServiceImpl - delete: " + direccionDTO.getId());

        Optional<Cliente>  cliente   = clienteRepository.findById(clienteDTO.getId());
        Optional<Direccion> direccion = direccionRepository.findById(direccionDTO.getId());

        if (cliente.isPresent() && direccion.isPresent()) {
            cliente.get().getListaDirecciones().remove(direccion.get());
            direccion.get().getListaClientes().remove(cliente.get());
            clienteRepository.save(cliente.get());
        }
    }
}`},

"ClienteDireccionDTO": { name:"ClienteDireccionDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;
import java.util.Date;

import com.example.demo.repository.entity.ClienteDireccion;

import lombok.Data;
import lombok.ToString;

@Data
public class ClienteDireccionDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;
    private Date fechaAlta;

    @ToString.Exclude
    private ClienteDTO clienteDTO;

    @ToString.Exclude
    private DireccionDTO direccionDTO;

    public static ClienteDireccionDTO convertToDTO(ClienteDireccion cd, ClienteDTO clienteDTO) {
        ClienteDireccionDTO dto = new ClienteDireccionDTO();
        dto.setId(cd.getId());
        dto.setFechaAlta(cd.getFechaAlta());
        dto.setClienteDTO(clienteDTO);
        dto.setDireccionDTO(DireccionDTO.convertToDTO(cd.getDireccion(), clienteDTO));
        return dto;
    }
}`},

"clientesHtml": { name:"clientes.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
<meta charset="UTF-8">
<title>Mantenimiento de clientes</title>
</head>
<body>
    <h1>Mantenimiento de clientes</h1>

    <table border="1">
        <tr>
            <th>id</th><th>Nombre</th><th>Apellidos</th>
            <th>NIF</th><th>Email</th><th>Acciones</th>
        </tr>
        <tr th:each="cliente : \${listaClientesDTO}">
            <td th:text="\${cliente.id}"></td>
            <td th:text="\${cliente.nombre}"></td>
            <td th:text="\${cliente.apellidos}"></td>
            <td th:text="\${cliente.nif}"></td>
            <td th:text="\${cliente.email}"></td>
            <td>
                <a th:href="@{/clientes/{id}(id=\${cliente.id})}">Ver</a> |
                <a th:href="@{/clientes/{id}/edit(id=\${cliente.id})}">Editar</a> |
                <a th:href="@{/clientes/{id}/delete(id=\${cliente.id})}">Borrar</a> |
                <a th:href="@{/clientes/{id}/cuentas(id=\${cliente.id})}">Cuentas</a> |
                <a th:href="@{/clientes/{id}/direcciones(id=\${cliente.id})}">Direcciones</a>
            </td>
        </tr>
    </table>
    <br>
    <a th:href="@{/clientes/add}">Nuevo cliente</a>
</body>
</html>`},

"clienteshowHtml": { name:"clienteshow.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
<meta charset="UTF-8">
<title>Datos del cliente</title>
</head>
<body>
    <h1>Datos del cliente</h1>

    <table border="0">
        <tr><td>id</td><td>:</td>
            <td th:text="\${clienteDTO.id}"></td></tr>
        <tr><td>Nombre</td><td>:</td>
            <td th:text="\${clienteDTO.nombre}"></td></tr>
        <tr><td>Apellidos</td><td>:</td>
            <td th:text="\${clienteDTO.apellidos}"></td></tr>
        <tr><td>NIF</td><td>:</td>
            <td th:text="\${clienteDTO.nif}"></td></tr>
        <tr><td>Correo electrónico</td><td>:</td>
            <td th:text="\${clienteDTO.email}"></td></tr>
        <tr><td>Recomendación</td><td>:</td>
            <td th:text="\${clienteDTO.recomendacionDTO.observaciones}"></td></tr>
    </table>
    <br>
    <a th:href="@{/clientes}">Volver a la lista de clientes</a>
</body>
</html>`}

});

/* nombre de fichero -> id en CODE (para abrirlos desde el árbol) */
window.BYNAME = (function(){
  const m = {};
  for (const [id, f] of Object.entries(window.CODE)) {
    // la última versión de cada fichero gana (Cliente@5 sobre Cliente@1)
    m[f.name] = id;
  }
  return m;
})();
