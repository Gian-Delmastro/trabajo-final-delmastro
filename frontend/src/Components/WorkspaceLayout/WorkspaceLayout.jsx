
import React, { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { useWorkspaceContext } from '../../Contexts/WorkspaceContext'
import { canManageWorkspace } from '../../utils/members'
import AddChannelForm from '../AddChannelForm/AddChannelForm'
import ChannelList from '../ChannelList/ChannelList'
import './WorkspaceLayout.css'

function WorkspaceLayout() {
    const { workspace, my_membership } = useWorkspaceContext()
    const [channels_updated, setChannelsUpdated] = useState(0)
    const location = useLocation()

    const can_manage = canManageWorkspace(my_membership?.rol)
    const is_channel_page = location.pathname.includes('/channels/')

    function handleChannelAdded() {
        setChannelsUpdated((previous) => previous + 1)
    }

    return (
        <div className={`workspace-layout ${is_channel_page ? 'workspace-layout--channel' : ''}`}>
            <aside className='workspace-sidebar'>
                <div className='workspace-sidebar__header'>
                    <Link
                        className='workspace-sidebar__home'
                        to={`/workspace/${workspace?._id}`}
                    >
                        <h2>{workspace?.nombre ?? 'Espacio de trabajo'}</h2>
                    </Link>
                </div>

                <nav className='workspace-sidebar__navigation'>
                    {
                        can_manage &&
                        <AddChannelForm
                            workspace_id={workspace?._id}
                            onAdded={handleChannelAdded}
                        />
                    }

                    <ChannelList
                        workspace_id={workspace?._id}
                        channels_updated={channels_updated}
                        can_manage={can_manage}
                    />
                </nav>
            </aside>

            <main className='workspace-layout__main'>
                <Outlet />
            </main>
        </div>
    )
}

export default WorkspaceLayout
