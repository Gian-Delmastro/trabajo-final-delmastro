/*
Helpers para mostrar miembros y roles (se usan en la lista de espacios de trabajo
y en el detalle de cada uno).
*/

/*
Colores para los recuadros de iniciales de los miembros.
El color se elige de forma deterministica a partir del nombre,
asi que cada miembro siempre tiene el mismo color.
*/
const MEMBER_COLORS = ['#2BAC76', '#1264A3', '#E01E5A', '#ECB22E', '#611F69', '#E8912D', '#0EB07D', '#C239B3']

export function getMemberColor(member_name = '') {
    let hash = 0
    for (let i = 0; i < member_name.length; i++) {
        hash = (hash + member_name.charCodeAt(i)) % MEMBER_COLORS.length
    }
    return MEMBER_COLORS[hash]
}

export function getInitial(member_name = '') {
    return member_name.trim().charAt(0).toUpperCase() || '?'
}

export const ROLE_LABELS = {
    owner: 'Propietario',
    admin: 'Administrador',
    user: 'Miembro'
}

/* Roles que puede asignar cada rol al agregar un miembro (coincide con las reglas del backend) */
export function getAssignableRoles(my_role) {
    if (my_role === 'owner') {
        return ['admin', 'user']
    }
    if (my_role === 'admin') {
        return ['user']
    }
    return []
}

export function canManageWorkspace(my_role) {
    return my_role === 'owner' || my_role === 'admin'
}
