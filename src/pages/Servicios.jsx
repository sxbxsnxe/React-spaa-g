    import { useNavigate } from 'react-router-dom'

    export default function Servicios() {
    const navigate = useNavigate()

    return (
        <div>
        <h1>Servicios</h1>
        <p>Aquí están nuestros servicios principales</p>
        <ul>
            <li>Servicio 1</li>
            <li>Servicio 2</li>
            <li>Servicio 3</li>
        </ul>
        <button onClick={() => navigate('/')}>
            Volver al Dashboard
        </button>
        </div>
    )
    }
