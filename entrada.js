export const obtenerNombreUsuario = () => {
  let [,, usu] = process.argv;
  return usu;
};
