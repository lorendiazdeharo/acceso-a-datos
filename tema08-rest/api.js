/* ===========================================================
   Un servidor REST de mentira, pero que se comporta de verdad.
   Resuelve las peticiones del cliente del panel derecho contra
   los datos de code.js y devuelve cuerpo + código de estado.
   =========================================================== */
(function(){

const BASE = "http://localhost:8888";

/* copia de trabajo: el POST, el PUT y el DELETE la modifican */
let db = null;
function reset(){
  db = {
    clientes: CLIENTES.map(c=>Object.assign({}, c)),
    siguienteId: Math.max(...CLIENTES.map(c=>c.id)) + 1
  };
}
reset();
window.apiReset = reset;

/* ---------- construcción del cuerpo de un cliente ---------- */
function cuentasDe(id){
  return CUENTAS.filter(c=>c.idCliente===id).map(c=>({
    id:c.id, banco:c.banco, sucursal:c.sucursal, dc:c.dc,
    numeroCuenta:c.numeroCuenta, saldoActual:c.saldoActual
  }));
}
/* nivel 2: el cliente lleva dentro sus colecciones */
function dto(c, opts){
  opts = opts || {};
  const o = {
    id:c.id, nif:c.nif, nombre:c.nombre, apellidos:c.apellidos,
    claveSeguridad:c.claveSeguridad, email:c.email
  };
  if(c.fechaNacimiento !== undefined) o.fechaNacimiento = c.fechaNacimiento;
  if(opts.ciclos){
    /* sin las anotaciones de Jackson: la recursión no para */
    o.recomendacionDTO = RECOMENDACIONES[c.id]
      ? { id:RECOMENDACIONES[c.id].id, observaciones:RECOMENDACIONES[c.id].observaciones,
          clienteDTO: { id:c.id, nombre:c.nombre,
            recomendacionDTO: { id:RECOMENDACIONES[c.id].id,
              clienteDTO: "… y así hasta el StackOverflowError" } } }
      : null;
    return o;
  }
  if(opts.anidado !== false){
    o.recomendacionDTO = RECOMENDACIONES[c.id]
      ? { id:RECOMENDACIONES[c.id].id, observaciones:RECOMENDACIONES[c.id].observaciones }
      : null;
    o.listaCuentasDTO = cuentasDe(c.id);
  }
  return o;
}
/* nivel 3: en lugar de las colecciones, enlaces */
function hal(c){
  const o = dto(c, {anidado:false});
  o._links = {
    self:        { href:`${BASE}/ws/clientes/${c.id}` },
    cuentas:     { href:`${BASE}/ws/clientes/${c.id}/cuentas` },
    direcciones: { href:`${BASE}/ws/clientes/${c.id}/direcciones` },
    clientes:    { href:`${BASE}/ws/clientes` }
  };
  return o;
}

/* ---------- utilidades ---------- */
function error(status, err, msg, path){
  return { status, body:{
    status, error:err, message:msg, path,
    timestamp: new Date().toISOString().slice(0,23)
  }};
}
function parseUrl(url){
  let u = url.trim();
  u = u.replace(/^https?:\/\/[^/]+/,"");
  const q = u.indexOf("?");
  const path = q<0 ? u : u.slice(0,q);
  const params = {};
  if(q>=0) u.slice(q+1).split("&").forEach(p=>{
    if(!p) return;
    const i = p.indexOf("=");
    const k = i<0?p:p.slice(0,i), v = i<0?"":decodeURIComponent(p.slice(i+1).replace(/\+/g," "));
    params[k] = v;
  });
  return { path: path.replace(/\/+$/,"") || "/", params };
}

/* ===========================================================
   El servidor
   modo: "nivel2" (por defecto) | "hateoas" | "ciclos"
   =========================================================== */
window.apiCall = function(method, url, bodyText, modo){
  const { path, params } = parseUrl(url);
  method = method.toUpperCase();
  modo = modo || "nivel2";

  /* el prefijo /ws es obligatorio: así lo exige el controlador */
  if(!/^\/ws\//.test(path) && path!=="/ws"){
    return error(404, "NOT_FOUND",
      "No hay ningún endpoint mapeado en " + path + ". Recuerda el prefijo /ws.", path);
  }

  const mCol = path.match(/^\/ws\/clientes$/);
  const mId  = path.match(/^\/ws\/clientes\/(\d+)$/);
  const mSub = path.match(/^\/ws\/clientes\/(\d+)\/(cuentas|direcciones)$/);

  /* ---- colección ---- */
  if(mCol){
    if(method==="GET"){
      let lista = db.clientes;

      if(params.apellidos){
        const t = params.apellidos.toLowerCase();
        lista = lista.filter(c=>c.apellidos.toLowerCase().includes(t));
      }

      /* paginación: solo si llega page o size */
      if(params.page !== undefined || params.size !== undefined){
        const size = Math.max(1, parseInt(params.size||"5",10));
        const page = Math.max(0, parseInt(params.page||"0",10));
        let orden = lista.slice();
        if(params.sort){
          const [campo, dir] = params.sort.split(",");
          orden.sort((a,b)=>String(a[campo]??"").localeCompare(String(b[campo]??""),"es"));
          if((dir||"asc").toLowerCase()==="desc") orden.reverse();
        }
        const total = orden.length;
        const totalPages = Math.max(1, Math.ceil(total/size));
        const content = orden.slice(page*size, page*size+size)
                             .map(c=> modo==="hateoas" ? hal(c) : dto(c));
        return { status:200, body:{
          content,
          pageable:{ pageNumber:page, pageSize:size,
                     sort:{ sorted: !!params.sort, unsorted: !params.sort } },
          totalElements: total,
          totalPages: totalPages,
          size: size,
          number: page,
          first: page===0,
          last: page>=totalPages-1,
          numberOfElements: content.length,
          empty: content.length===0
        }};
      }

      if(modo==="hateoas"){
        return { status:200, body:{
          _embedded:{ clienteDTOList: lista.map(hal) },
          _links:{ self:{ href:`${BASE}/ws/clientes` } }
        }};
      }
      return { status:200, body: lista.map(c=>dto(c,{ciclos:modo==="ciclos"})) };
    }

    if(method==="POST"){
      let nuevo;
      try { nuevo = JSON.parse(bodyText||"{}"); }
      catch(e){ return error(400,"BAD_REQUEST","El cuerpo de la petición no es un JSON válido.", path); }

      /* validación, como haría @Valid */
      const fallos = {};
      if(!nuevo.nombre)    fallos.nombre = "El nombre no puede estar vacío";
      if(!nuevo.apellidos) fallos.apellidos = "Los apellidos no pueden estar vacíos";
      if(!nuevo.email)     fallos.email = "El correo no puede estar vacío";
      else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(nuevo.email))
        fallos.email = "El correo electrónico no es válido";
      if(nuevo.nif && !/^\d{8}[A-Za-z]$/.test(nuevo.nif))
        fallos.nif = "El NIF debe tener 8 dígitos y una letra";
      if(Object.keys(fallos).length) return { status:400, body:fallos };

      if(db.clientes.some(c=>c.email.toLowerCase()===String(nuevo.email).toLowerCase()))
        return error(409,"CONFLICT","Conflicto de datos: Ya existe un cliente con ese email", path);

      const c = {
        id: db.siguienteId++,
        nif: nuevo.nif||null, nombre: nuevo.nombre, apellidos: nuevo.apellidos,
        claveSeguridad: nuevo.claveSeguridad||null, email: nuevo.email,
        fechaNacimiento: nuevo.fechaNacimiento||null
      };
      db.clientes.push(c);
      return { status:201, body: modo==="hateoas" ? hal(c) : dto(c,{anidado:false}) };
    }

    if(method==="PUT"){
      let edit;
      try { edit = JSON.parse(bodyText||"{}"); }
      catch(e){ return error(400,"BAD_REQUEST","El cuerpo de la petición no es un JSON válido.", path); }
      if(edit.id===undefined || edit.id===null)
        return error(400,"BAD_REQUEST","Para actualizar hace falta el id del cliente.", path);

      const c = db.clientes.find(x=>x.id===Number(edit.id));
      if(!c) return error(404,"NOT_FOUND","Cliente no encontrado con id: "+edit.id, path);

      ["nif","nombre","apellidos","claveSeguridad","email","fechaNacimiento"].forEach(k=>{
        if(edit[k]!==undefined) c[k]=edit[k];
      });
      return { status:200, body: modo==="hateoas" ? hal(c) : dto(c,{anidado:false}) };
    }

    return error(405,"METHOD_NOT_ALLOWED","El método "+method+" no está mapeado en "+path, path);
  }

  /* ---- un cliente ---- */
  if(mId){
    const id = Number(mId[1]);
    const c = db.clientes.find(x=>x.id===id);

    if(method==="GET"){
      if(!c) return error(404,"NOT_FOUND","Cliente no encontrado con id: "+id, path);
      return { status:200, body: modo==="hateoas" ? hal(c) : dto(c,{ciclos:modo==="ciclos"}) };
    }
    if(method==="DELETE"){
      if(!c) return error(404,"NOT_FOUND","Cliente no encontrado con id: "+id, path);
      db.clientes = db.clientes.filter(x=>x.id!==id);
      return { status:200, body:"Cliente borrado satisfactoriamente" };
    }
    return error(405,"METHOD_NOT_ALLOWED","El método "+method+" no está mapeado en "+path, path);
  }

  /* ---- subrecursos (solo con HATEOAS tiene sentido llegar aquí) ---- */
  if(mSub){
    const id = Number(mSub[1]);
    const c = db.clientes.find(x=>x.id===id);
    if(!c) return error(404,"NOT_FOUND","Cliente no encontrado con id: "+id, path);
    if(method!=="GET")
      return error(405,"METHOD_NOT_ALLOWED","El método "+method+" no está mapeado en "+path, path);

    if(mSub[2]==="cuentas"){
      const lista = cuentasDe(id).map(q=>{
        if(modo!=="hateoas") return q;
        return Object.assign({}, q, {_links:{
          self:{ href:`${BASE}/ws/cuentas/${q.id}` },
          cliente:{ href:`${BASE}/ws/clientes/${id}` }
        }});
      });
      return { status:200, body: lista };
    }
    return { status:200, body: [] };
  }

  return error(404,"NOT_FOUND","No hay ningún endpoint mapeado en "+path, path);
};

/* ---------- resaltado de JSON ---------- */
window.jsonHTML = function(value){
  const txt = typeof value === "string" ? JSON.stringify(value) : JSON.stringify(value, null, 2);
  return txt.replace(/[&<>]/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[ch]))
    .replace(/("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
      (m, str, colon, lit, num)=>{
        if(str) return colon
          ? '<span class="jk">'+str+'</span><span class="jp">'+colon+'</span>'
          : '<span class="js">'+str+'</span>';
        if(lit) return '<span class="jl">'+lit+'</span>';
        return '<span class="jn">'+num+'</span>';
      });
};

/* texto de un código de estado */
window.statusText = function(s){
  return ({200:"OK",201:"Created",204:"No Content",400:"Bad Request",401:"Unauthorized",
           403:"Forbidden",404:"Not Found",405:"Method Not Allowed",409:"Conflict",
           500:"Internal Server Error"})[s] || "";
};
window.statusKind = function(s){
  return s<300 ? "ok" : s<400 ? "redir" : s<500 ? "cli" : "srv";
};

})();
