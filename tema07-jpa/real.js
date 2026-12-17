/* Código real del proyecto demo5 / demo6 */
Object.assign(window.CODE, {

"Demo5Application": { name:"Demo5Application.java", path:"com.example.demo", lang:"java", src:
`package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Demo5Application {

    public static void main(String[] args) {
        SpringApplication.run(Demo5Application.class, args);
    }

}` },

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


}` },

"Recomendacion@0": { name:"Recomendacion.java", path:"com.example.demo.repository.entity", lang:"java", src:
`package com.example.demo.repository.entity;

import com.example.demo.model.dto.ClienteDTO;
import com.example.demo.model.dto.RecomendacionDTO;

import lombok.Data;
import lombok.ToString;

@Data
public class Recomendacion {

    private Long id;
    private String observaciones;
    @ToString.Exclude
    private Cliente cliente;


}` },

"ClienteRepository@0": { name:"ClienteRepository.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.List;

import com.example.demo.repository.entity.Cliente;

public interface ClienteRepository {

    List<Cliente> findAll();
    Cliente findById(Cliente cliente);
    void save(Cliente cliente);
    void delete(Cliente cliente);

}` },

"ClienteRepositoryImpl": { name:"ClienteRepositoryImpl.java", path:"com.example.demo.repository.dao", lang:"java", src:
`package com.example.demo.repository.dao;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Repository;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Recomendacion;

@Repository
public class ClienteRepositoryImpl implements ClienteRepository{

    private static List<Cliente> datos = new ArrayList<Cliente>();

    static {
        // Creamos 5 clientes
        Cliente c1 = new Cliente();
        c1.setId(Long.valueOf(datos.size()+1));
        c1.setNombre("Antonio");
        c1.setApellidos("Lopez");
        c1.setNif("11111111A");
        c1.setEmail("antonio.lopez@prueba.com");
        c1.setClaveSeguridad("12345");

        Recomendacion r1 = new Recomendacion();
        r1.setId(Long.valueOf(datos.size()+1));
        r1.setObservaciones("No tiene ninguna.");

        r1.setCliente(c1);
        c1.setRecomendacion(r1);

        datos.add(c1);

        Cliente c2 = new Cliente();
        c2.setId(Long.valueOf(datos.size()+1));
        c2.setNombre("Belen");
        c2.setApellidos("Cuenca");
        c2.setNif("22222222B");
        c2.setEmail("belen.cuenca@prueba.com");
        c2.setClaveSeguridad("67890");

        Recomendacion r2 = new Recomendacion();
        r2.setId(Long.valueOf(datos.size()+1));
        r2.setObservaciones("Muy recomendada");
        r2.setCliente(c2);
        c2.setRecomendacion(r2);
        datos.add(c2);

        Cliente c3 = new Cliente();
        c3.setId(Long.valueOf(datos.size()+1));
        c3.setNombre("Juan");
        c3.setApellidos("Pérez");
        c3.setNif("33333333C");
        c3.setEmail("juan.perez@prueba.com");
        c3.setClaveSeguridad("02468");

        Recomendacion r3 = new Recomendacion();
        r3.setId(Long.valueOf(datos.size()+1));
        r3.setObservaciones("Sin comentarios");
        r3.setCliente(c3);
        c3.setRecomendacion(r3);
        datos.add(c3);

        Cliente c4 = new Cliente();
        c4.setId(Long.valueOf(datos.size()+1));
        c4.setNombre("María");
        c4.setApellidos("Rodríguez");
        c4.setNif("44444444D");
        c4.setEmail("maria.rodriguez@prueba.com");
        c4.setClaveSeguridad("13579");

        Recomendacion r4 = new Recomendacion();
        r4.setId(Long.valueOf(datos.size()+1));
        r4.setObservaciones("Le encanta The Mandalorian");
        r4.setCliente(c4);
        c4.setRecomendacion(r4);
        datos.add(c4);

        Cliente c5 = new Cliente();
        c5.setId(Long.valueOf(datos.size()+1));
        c5.setNombre("Juan");
        c5.setApellidos("Gómez-Jurado");
        c5.setNif("55555555E");
        c5.setEmail("juan.gomez-jurado@prueba.com");
        c5.setClaveSeguridad("98765");

        Recomendacion r5 = new Recomendacion();
        r5.setId(Long.valueOf(datos.size()+1));
        r5.setObservaciones("Escritor famoso");
        r5.setCliente(c5);
        c5.setRecomendacion(r5);
        datos.add(c5);

    }

    @Override
    public List<Cliente> findAll() {
        return datos;
    }

    @Override
    public Cliente findById(Cliente cliente) {
        int posicion = datos.indexOf(cliente);
        return datos.get(posicion);
    }

    @Override
    public void save(Cliente cliente) {
        if(cliente.getId() != null) {
            int posicion = datos.indexOf(cliente);
            datos.set(posicion, cliente);
        }else {
            // Inicializamos el valor del id en caso de que no tenga dartos
            Long id = Long.valueOf(1);
            // Comprobamos que tiene datos para asignar un nuevo id. Si no tiene se asigna 1
            if(datos.size()>0) {
                id = datos.get(datos.size() - 1).getId() + 1;
            }
            cliente.setId(id);
            cliente.getRecomendacion().setId(id);
            datos.add(cliente);
        }
    }

    @Override
    public void delete(Cliente cliente) {
        int posicion = datos.indexOf(cliente);
        datos.remove(posicion);
    }

}` },

"ClienteDTO": { name:"ClienteDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Recomendacion;

import lombok.Data;

@Data
public class ClienteDTO implements Serializable{

    private static final long serialVersionUID = 1L;
    private Long id;
    private String nif;
    private String nombre;
    private String apellidos;
    private String claveSeguridad;
    private String email;
    private RecomendacionDTO recomendacionDTO;

    // Convertir una entidad a un DTO
    public static ClienteDTO convertToDTO(Cliente cliente) {

        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(cliente.getId());
        clienteDTO.setNif(cliente.getNif());
        clienteDTO.setNombre(cliente.getNombre());
        clienteDTO.setApellidos(cliente.getApellidos());
        clienteDTO.setClaveSeguridad(cliente.getClaveSeguridad());
        clienteDTO.setEmail(cliente.getEmail());

        RecomendacionDTO rec = RecomendacionDTO.converToDTO(cliente.getRecomendacion(), clienteDTO);
        clienteDTO.setRecomendacionDTO(rec);

        return clienteDTO;

    }

    // Convertir un DTO a una entidad
    public static Cliente convertToEntity(ClienteDTO clienteDTO) {

        Cliente cliente = new Cliente();
        cliente.setId(clienteDTO.getId());
        cliente.setNif(clienteDTO.getNif());
        cliente.setNombre(clienteDTO.getNombre());
        cliente.setApellidos(clienteDTO.getApellidos());
        cliente.setClaveSeguridad(clienteDTO.getClaveSeguridad());
        cliente.setEmail(clienteDTO.getEmail());

        Recomendacion rec = RecomendacionDTO.convertToEntity(clienteDTO.getRecomendacionDTO(), cliente);
        cliente.setRecomendacion(rec);

        return cliente;

    }

    // Constructor vacio
    public ClienteDTO() {
        super();
        this.recomendacionDTO = new RecomendacionDTO();
    }


}` },

"RecomendacionDTO": { name:"RecomendacionDTO.java", path:"com.example.demo.model.dto", lang:"java", src:
`package com.example.demo.model.dto;

import java.io.Serializable;

import com.example.demo.repository.entity.Cliente;
import com.example.demo.repository.entity.Recomendacion;

import lombok.Data;
import lombok.ToString;

@Data
public class RecomendacionDTO implements Serializable{

    private static final long serialVersionUID = 1L;
    private Long id;
    private String observaciones;
    @ToString.Exclude
    private ClienteDTO clienteDTO;

    // Convertir de entidad a DTO
    public static RecomendacionDTO converToDTO(Recomendacion recomendacion, ClienteDTO clienteDTO) {

        RecomendacionDTO recomendacionDTO = new RecomendacionDTO();
        recomendacionDTO.setId(recomendacion.getId());
        recomendacionDTO.setObservaciones(recomendacion.getObservaciones());
        recomendacionDTO.setClienteDTO(clienteDTO);

        return recomendacionDTO;
    }

    // Convertir de DTO a entidad
    public static Recomendacion convertToEntity(RecomendacionDTO recomendacionDTO, Cliente cliente) {

        Recomendacion recomendacion = new Recomendacion();
        recomendacion.setId(recomendacionDTO.getId());
        recomendacion.setObservaciones(recomendacionDTO.getObservaciones());
        recomendacion.setCliente(cliente);

        return recomendacion;
    }

}` },

"ClienteService": { name:"ClienteService.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.List;

import com.example.demo.model.dto.ClienteDTO;

public interface ClienteService {

    List<ClienteDTO> findAll();
    ClienteDTO findById(ClienteDTO clienteDTO);
    void save(ClienteDTO clienteDTO);
    void delete(ClienteDTO clienteDTO);
}` },

"ClienteServiceImpl@0": { name:"ClienteServiceImpl.java", path:"com.example.demo.service", lang:"java", src:
`package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;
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

        /*
        List<ClienteDTO> listaClientesDTO = new ArrayList<ClienteDTO>();
        List<Cliente> listaClientes = clienteRepository.findAll();
        for(int i=0; i < listaClientes.size();i++) {
            Cliente cliente = listaClientes.get(i);
            ClienteDTO clienteDTO = ClienteDTO.convertToDTO(cliente);
            listaClientesDTO.add(clienteDTO);
        } */
        List<ClienteDTO> listaClientesDTO = clienteRepository.findAll()
                .stream()
                .map(p->ClienteDTO.convertToDTO(p))
                .collect(Collectors.toList());

        return listaClientesDTO;
    }

    @Override
    public ClienteDTO findById(ClienteDTO clienteDTO) {

        log.info("ClienteServiceImpl - findById: Buscar cliente por id: " + clienteDTO.getId());

        Cliente cliente = new Cliente();
        cliente.setId(clienteDTO.getId());

        cliente = clienteRepository.findById(cliente);
        if(cliente!=null) {
            clienteDTO = ClienteDTO.convertToDTO(cliente);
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

        Cliente cliente = new Cliente();
        cliente.setId(clienteDTO.getId());
        clienteRepository.delete(cliente);

    }

}` },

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

    // Listar los clientes
    @GetMapping("/clientes")
    public ModelAndView findAll() {

        log.info("ClienteController - findAll: Mostramos todos los clientes");

        ModelAndView mav = new ModelAndView("clientes");
        List<ClienteDTO> listaClientesDTO = clienteService.findAll();
        mav.addObject("listaClientesDTO", listaClientesDTO);

        return mav;

    }

    // Visualizar la informacion de un cliente
    @GetMapping("/clientes/{idCliente}")
    public ModelAndView findById(@PathVariable("idCliente") Long idCliente) {

        log.info("ClienteController - findById: Mostramos la informacion del cliente:" + idCliente);

        // Obtenemos el cliente y lo pasamos al modelo
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(idCliente);
        clienteDTO = clienteService.findById(clienteDTO);

        ModelAndView mav = new ModelAndView("clienteshow");
        mav.addObject("clienteDTO", clienteDTO);

        return mav;
    }


    // Alta de clientes
    @GetMapping("/clientes/add")
    public ModelAndView add() {

        log.info("ClienteController - add: Anyadimos un nuevo cliente");

        ModelAndView mav = new ModelAndView("clienteform");
        mav.addObject("clienteDTO", new ClienteDTO());
        mav.addObject("add", true);

        return mav;
    }

    // Salvar clientes
    @PostMapping("/clientes/save")
    public ModelAndView save(@ModelAttribute("clienteDTO") ClienteDTO clienteDTO) {

        log.info("ClienteController - save: Salvamos los datos del cliente:" + clienteDTO.toString());

        // Invocamos a la capa de servicios para que almacene los datos del cliente
        clienteService.save(clienteDTO);

        // Redireccionamos para volver a invocar el metodo que escucha /clientes
        ModelAndView mav = new ModelAndView("redirect:/clientes");
        return mav;
    }

    // Actualizar la informacion de un cliente
    @GetMapping("/clientes/update/{idCliente}")
    public ModelAndView update(@PathVariable("idCliente") Long idCliente) {

        log.info("ClienteController - update: Modificamos el cliente: " + idCliente);

        // Obtenemos el cliente y lo pasamos al modelo para ser actualizado
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(idCliente);
        clienteDTO = clienteService.findById(clienteDTO);

        ModelAndView mav = new ModelAndView("clienteform");
        mav.addObject("clienteDTO", clienteDTO);
        mav.addObject("add", false);

        return mav;
    }


    // Borrar un cliente
    @GetMapping("/clientes/delete/{idCliente}")
    public ModelAndView delete(@PathVariable("idCliente") Long idCliente) {

        log.info("ClienteController - delete: Borramos el cliente:" + idCliente);

        // Creamos un cliente y le asignamos el id. Este cliente es el que se va a borrar
        ClienteDTO clienteDTO = new ClienteDTO();
        clienteDTO.setId(idCliente);
        clienteService.delete(clienteDTO);

        // Redireccionamos para volver a invocar al metodo que escucha /clientes
        ModelAndView mav = new ModelAndView("redirect:/clientes");

        return mav;
    }

}` },

"IndexController": { name:"IndexController.java", path:"com.example.demo.web.controller", lang:"java", src:
`package com.example.demo.web.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.servlet.ModelAndView;

@Controller
public class IndexController {

    private static final Logger log = LoggerFactory.getLogger(IndexController.class);

    @Value("\${aplicacion.nombre}")
    private String nombreAplicacion;

    @Value("\${asignatura}")
    private String nombreAsignatura;

    @GetMapping("/")
    public ModelAndView index() {

        log.info("IndexController - index: Mostramos la pagina inicial");

        ModelAndView mav = new ModelAndView("index");
        mav.addObject("titulo", nombreAplicacion);
        mav.addObject("nombreAsignatura", nombreAsignatura);

        return mav;
    }
}` },

"indexHtml": { name:"index.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title th:text="\${titulo}"></title>
</head>
<body>
    <h1 th:utext="\${titulo}"></h1>
    <br>
    <a th:href="@{/clientes}">Gestión de clientes</a>
    <br>
    <br>
    <p th:utext="\${nombreAsignatura}"></p>
</body>
</html>` },

"clientesHtml": { name:"clientes.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>Mantenimiento de clientes</title>
</head>
<body>
    <div>
        <br>
        <h2 th:if="\${listaClientesDTO.isEmpty()}">No hay clientes</h2>
        <div th:if="\${!listaClientesDTO.isEmpty()}">
            <h2>Mantenimiento de clientes</h2>
            <table border="1">
                <thead>
                    <tr>
                        <td>id</td>
                        <td>Nombre</td>
                        <td>Apellidos</td>
                        <td>NIF</td>
                        <td>Correo electrónico</td>
                        <td>Editar</td>
                        <td>Eliminar</td>
                    </tr>
                </thead>
                <tbody>
                    <tr th:each="item : \${listaClientesDTO}">
                        <td><a
                            th:href="@{/clientes/{idCliente}(idCliente=\${item.id})}"
                            th:text="\${item.id}"></a></td>
                        <td th:text="\${item.nombre}" />
                        <td th:text="\${item.apellidos}" />
                        <td th:text="\${item.nif}" />
                        <td th:text="\${item.email}" />
                        <td><a
                            th:href="@{/clientes/update/{idCliente}(idCliente=\${item.id})}" />Editar</a></td>
                        <td><a
                            th:href="@{/clientes/delete/{idCliente}(idCliente=\${item.id})}" />Eliminar</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    <br>
    <div>
        <a th:href="@{/clientes/add}">Nuevo cliente</a> <br> <a th:href="@{/}">Volver
            al inicio</a>
    </div>
</body>
</html>` },

"clienteshowHtml": { name:"clienteshow.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>Visualizar cliente</title>
</head>
<body>
    <h1>Visualizar cliente</h1>
    <br>
    <table border="0">
        <tr>
            <td>id</td>
            <td>:</td>
            <td th:text="\${clienteDTO.id}"></td>
        </tr>
        <tr>
            <td>Nombre</td>
            <td>:</td>
            <td th:text="\${clienteDTO.nombre}"></td>
        </tr>
        <tr>
            <td>Apellidos</td>
            <td>:</td>
            <td th:text="\${clienteDTO.apellidos}"></td>
        </tr>
        <tr>
            <td>NIF</td>
            <td>:</td>
            <td th:text="\${clienteDTO.nif}"></td>
        </tr>
        <tr>
            <td>Correo electrónico</td>
            <td>:</td>
            <td th:text="\${clienteDTO.email}"></td>
        </tr>
        <tr>
            <td>Clave seguridad</td>
            <td>:</td>
            <td th:text="\${clienteDTO.claveSeguridad}"></td>
        </tr>
        <tr>
            <td>Recomendación</td>
            <td>:</td>
            <td th:text="\${clienteDTO.recomendacionDTO.observaciones}"></td>
        </tr>
    </table>
    <br>
    <br>
    <a th:href="@{/clientes}">Volver a la lista de clientes</a>
</body>
</html>` },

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
    <br>
    <form th:action="@{/clientes/save}" th:object="\${clienteDTO}"
        method="POST">
        <table border="0">
            <tr th:if="\${clienteDTO.id}">
                <td>id</td>
                <td>:</td>
                <td> <input type="text" th:field="*{id}" readonly/> </td>
            </tr>
            <tr>
                <td>Nombre</td>
                <td>:</td>
                <td> <input type="text" th:field="*{nombre}" /> </td>
            </tr>
            <tr>
                <td>Apellidos</td>
                <td>:</td>
                <td> <input type="text" th:field="*{apellidos}" /> </td>
            </tr>
            <tr>
                <td>NIF</td>
                <td>:</td>
                <td> <input type="text" th:field="*{nif}" /> </td>
            </tr>
            <tr>
                <td>Correo electrónico</td>
                <td>:</td>
                <td> <input type="text" th:field="*{email}" /> </td>
            </tr>
            <tr>
                <td>Clave seguridad</td>
                <td>:</td>
                <td> <input type="text" th:field="*{claveSeguridad}" /> </td>
            </tr>
            <tr>
                <td>Recomendación</td>
                <td>:</td>
                <td> <textarea th:field="*{recomendacionDTO.observaciones}" rows="4" cols="50" /> </td>
            </tr>
        </table>
        <input type="submit" th:value="\${add} ? 'Nuevo' : 'Actualizar'" />
    </form>
    <br>
    <a th:href="@{/clientes}">Volver a la lista de clientes</a>
</body>
</html>` },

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

        /*
        List<ClienteDTO> listaClientesDTO = new ArrayList<ClienteDTO>();
        List<Cliente> listaClientes = clienteRepository.findAll();
        for(int i=0; i < listaClientes.size();i++) {
            Cliente cliente = listaClientes.get(i);
            ClienteDTO clienteDTO = ClienteDTO.convertToDTO(cliente);
            listaClientesDTO.add(clienteDTO);
        } */
        List<ClienteDTO> listaClientesDTO = clienteRepository.findAll()
                .stream()
                .map(p->ClienteDTO.convertToDTO(p))
                .collect(Collectors.toList());

        return listaClientesDTO;
    }

    @Override
    public ClienteDTO findById(ClienteDTO clienteDTO) {

        log.info("ClienteServiceImpl - findById: Buscar cliente por id: " + clienteDTO.getId());

        // findById recibe ahora un Long y devuelve un Optional<Cliente>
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

        // Borramos directamente por el id
        clienteRepository.deleteById(clienteDTO.getId());

    }

}` },

"clienteform@2": { name:"clienteform.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
<meta charset="UTF-8">
<title th:text="\${add} ? 'Nuevo cliente' : 'Actualizar cliente'"></title>
</head>
<body>
    <h1 th:text="\${add} ? 'Nuevo cliente' : 'Actualizar cliente'" />
    <br>
    <br>
    <form th:action="@{/clientes/save}" th:object="\${clienteDTO}"
        method="POST">
        <table border="0">
            <tr th:if="\${clienteDTO.id}">
                <td>id</td>
                <td>:</td>
                <td> <input type="text" th:field="*{id}" readonly/> </td>
            </tr>
            <tr>
                <td>Nombre</td>
                <td>:</td>
                <td> <input type="text" th:field="*{nombre}" /> </td>
            </tr>
            <tr>
                <td>Apellidos</td>
                <td>:</td>
                <td> <input type="text" th:field="*{apellidos}" /> </td>
            </tr>
            <tr>
                <td>NIF</td>
                <td>:</td>
                <td> <input type="text" th:field="*{nif}" /> </td>
            </tr>
            <tr>
                <td>Correo electrónico</td>
                <td>:</td>
                <td> <input type="text" th:field="*{email}" /> </td>
            </tr>
            <tr>
                <td>Clave seguridad</td>
                <td>:</td>
                <td> <input type="text" th:field="*{claveSeguridad}" /> </td>
            </tr>
            <tr>
                <td>Recomendación</td>
                <td>:</td>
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
</html>` },

"pom5": { name:"pom.xml", path:"demo5", lang:"xml", src:
`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>2.7.5</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    <groupId>com.example</groupId>
    <artifactId>demo5</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>demo5</name>
    <description>Proyecto estructurado en SpringBoot</description>
    <properties>
        <java.version>17</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-thymeleaf</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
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
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>

</project>` },

"pom": { name:"pom.xml", path:"demo6", lang:"xml", src:
`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.4</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    <groupId>com.example</groupId>
    <artifactId>demo6</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>demo6</name>
    <description>Proyecto estructurado en SpringBoot</description>
    <properties>
        <java.version>17</java.version>
    </properties>
    <dependencies>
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
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>

</project>` },

"Demo6Application": { name:"Demo6Application.java", path:"com.example.demo", lang:"java", src:
`package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Demo6Application {

    public static void main(String[] args) {
        SpringApplication.run(Demo6Application.class, args);
    }

}` },

});

/* nombre de fichero -> id en CODE (para abrirlos desde el árbol) */
window.BYNAME = (function(){
  const m = {};
  for (const [id, f] of Object.entries(window.CODE)) m[f.name] = id;
  return m;
})();

/* vista de direcciones (capítulo N a N) */
Object.assign(window.CODE, {
"direccionesHtml": { name:"direcciones.html", path:"src/main/resources/templates", lang:"html", src:
`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>Mantenimiento de direcciones</title>
</head>
<body>
    <h2>Direcciones de
        <span th:text="\${clienteDTO.nombre} + ' ' + \${clienteDTO.apellidos}"></span>
    </h2>

    <table border="1">
        <thead>
            <tr>
                <td>id</td>
                <td>Descripción</td>
                <td>País</td>
                <td>CP</td>
                <td>Eliminar</td>
            </tr>
        </thead>
        <tbody>
            <tr th:each="item : \${listaDireccionesDTO}">
                <td th:text="\${item.id}" />
                <td th:text="\${item.descripcion}" />
                <td th:text="\${item.pais}" />
                <td th:text="\${item.cp}" />
                <td><a th:href="@{/clientes/{idc}/direcciones/delete/{id}
                       (idc=\${clienteDTO.id}, id=\${item.id})}">Eliminar</a></td>
            </tr>
        </tbody>
    </table>
    <br>
    <a th:href="@{/clientes/{idc}/direcciones/add(idc=\${clienteDTO.id})}">Nueva dirección</a>
    <br>
    <a th:href="@{/clientes}">Volver a la lista de clientes</a>
</body>
</html>`}
});
window.BYNAME = (function(){
  const m = {};
  for (const [id, f] of Object.entries(window.CODE)) m[f.name] = id;
  return m;
})();
