export function formatearEvento(evento) {
    
    if (!evento) {
        return 'Evento inválido o vacío';
    }
    
    
    if (!evento.repo || !evento.repo.name) {
        console.warn('Evento sin repositorio:', evento.type || 'desconocido');
        return `Evento ${evento.type || 'desconocido'} sin información de repositorio`;
    }
    
    const tipo = evento.type || 'EventoDesconocido';
    const repo = evento.repo.name;
    
    
    const payload = evento.payload || {};
    
    switch(tipo) {
        case 'PushEvent':
            
            const ref = payload.ref || 'refs/heads/main';
            const rama = ref.replace('refs/heads/', '');
            const commits = payload.commits?.length || 0;
            
            if (commits > 0) {
                return `Hizo push de ${commits} commit${commits > 1 ? 's' : ''} a ${repo} (rama ${rama})`;
            }
            return `Hizo push a ${repo} en la rama ${rama}`;
            
        case 'CreateEvent':
            const tipoCreacion = payload.ref_type || 'repositorio';
            const nombre = payload.ref || repo.split('/')[1];
            
            if (tipoCreacion === 'branch') {
                return `Creó rama ${nombre} en ${repo}`;
            } else if (tipoCreacion === 'repository') {
                return `Creó repositorio ${repo}`;
            } else if (tipoCreacion === 'tag') {
                return `Creó tag ${nombre} en ${repo}`;
            }
            return `Creó ${tipoCreacion} en ${repo}`;
            
        case 'WatchEvent':
            return `Dio star a ${repo}`;
            
        case 'IssuesEvent':
            const accion = payload.action || 'abrió';
            const titulo = payload.issue?.title || 'issue';
            return `${accion} issue "${titulo}" en ${repo}`;
            
        case 'PullRequestEvent':
            const prAccion = payload.action || 'abrió';
            const prTitulo = payload.pull_request?.title || 'pull request';
            return `${prAccion} PR "${prTitulo}" en ${repo}`;
            
        case 'DeleteEvent':
            const tipoEliminado = payload.ref_type || 'recurso';
            const nombreEliminado = payload.ref || '';
            return `Eliminó ${tipoEliminado} ${nombreEliminado} de ${repo}`;
            
        case 'ForkEvent':
            const forkRepo = payload.forkee?.full_name || 'repositorio';
            return `Hizo fork de ${repo} a ${forkRepo}`;
            
        default:
            return `${tipo} en ${repo}`;
    }
}