export async function obtenerUsuario(usuario) {
    try {
        const response = await fetch(`https://api.github.com/users/${usuario}/events`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error al obtener los usuarios:', error);
    }
}
