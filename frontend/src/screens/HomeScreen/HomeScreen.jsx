
import React from 'react'
import WorkspaceList from '../../Components/WorkspaceList/WorkspaceList'
import { getCurrentUser } from '../../utils/auth'
import './HomeScreen.css'

function HomeScreen() {
    const user = getCurrentUser()

    return (
        <div className='page home-screen'>
            <header className='home-screen__header'>
                <div>
                    <p className='home-screen__eyebrow'>
                        TU ESPACIO DE TRABAJO
                    </p>

                    <h1 className='home-screen__title'>
                        ¡Hola, {user?.name}!
                    </h1>

                    <p className='home-screen__subtitle'>
                        Elegí un espacio de trabajo para entrar o creá uno nuevo.
                    </p>
                </div>
            </header>

            <section className='home-screen__workspaces'>
                <WorkspaceList />
            </section>
        </div>
    )
}

export default HomeScreen
