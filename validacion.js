export const validarUsuario = (usuario) => {
   if(usuario === undefined || usuario === null || usuario === "") {
      return {
        valido: false,
        mensaje: 'No se ha proporcionado un nombre de usuario.'
      }
   }
   else {
return {
        valido: true,
        mensaje: 'todo correcto.'
      }
   }
}