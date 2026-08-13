import { obtenerNombreUsuario } from "./entrada.js";
import { validarUsuario } from "./validacion.js";
import { obtenerUsuario } from "./api.js";
import { formatearEvento } from "./formateador.js";

async function main() {
    let usuario = obtenerNombreUsuario();
    let respuesta = validarUsuario(usuario);
    
    if (!respuesta.valido) {
        console.log(respuesta.mensaje);
        return;
    }
    
    
    try {
        let data = await obtenerUsuario(usuario);
        
        if (!data || data.length === 0) {
            console.log('No se encontraron eventos para este usuario');
            return;
        }
        
        console.log(`\n Actividad reciente de ${usuario}:`);
        console.log('═'.repeat(50));
        
        
        const eventosMostrar = data.slice(0, 10);
        eventosMostrar.forEach((evento, index) => {
            const mensaje = formatearEvento(evento);
            console.log(`${index + 1}. ${mensaje}`);
        });
        
        if (data.length > 10) {
            console.log(`\n Mostrando 10 de ${data.length} eventos totales`);
        }
        
    } catch (error) {
        console.error('Error al obtener datos:', error.message);
    }
}

main();