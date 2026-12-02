import React from 'react'
import { getInitial, getMemberColor, ROLE_LABELS } from '../../utils/members'
import './MemberList.css'

/*
Lista de miembros de un espacio de trabajo.
- members: [{ member_id, member_nombre, member_rol }] (respuesta de GET /api/workspaces/:id/members)
- my_member_id: member_id de quien esta mirando la lista, para marcarlo con "Vos"
*/
function MemberList({ members, my_member_id }) {

  if (members.length === 0) {
    return <p className='member-list__empty'>Este espacio de trabajo todavía no tiene miembros.</p>
  }

  return (
    <ul className='member-list'>
      {
        members.map(
          (member) => (
            <li className='member-list__item' key={member.member_id}>
              <span
                className='member-list__avatar'
                style={{ backgroundColor: getMemberColor(member.member_nombre) }}
                aria-hidden='true'
              >
                {getInitial(member.member_nombre)}
              </span>
              <span className='member-list__name'>
                {member.member_nombre}
                {
                  member.member_id === my_member_id
                  &&
                  <span className='member-list__you'> (vos)</span>
                }
              </span>
              <span className={`role-badge role-badge--${member.member_rol}`}>
                {ROLE_LABELS[member.member_rol] ?? member.member_rol}
              </span>
            </li>
          )
        )
      }
    </ul>
  )
}

export default MemberList
