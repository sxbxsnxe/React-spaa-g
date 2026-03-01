    import { useNavigate } from 'react-router-dom'

    export default function Dashboard() {
    const navigate = useNavigate()

    return (
        <div>
        <h1>Dashboard</h1>
        <p>Bienvenido al Dashboard de nuestra aplicación</p>
        <button onClick={() => navigate('/servicios')}>
            Ir a Servicios
        </button>
        </div>
    )
    }
