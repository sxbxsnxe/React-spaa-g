    import { Link } from 'react-router-dom'

    export default function Portafolio() {
    const proyectos = [
        { codigo: '001', nombre: 'Proyecto React' },
        { codigo: '002', nombre: 'Tienda Online' },
        { codigo: '003', nombre: 'Blog Personal' }
    ]

    return (
        <div>
        <h1>Portafolio</h1>
        <p>Nuestros proyectos destacados</p>
        
        <ul>
            {proyectos.map((proyecto) => (
            <li key={proyecto.codigo}>
                <Link to={`/proyectos/${proyecto.codigo}`}>
                {proyecto.nombre}
                </Link>
            </li>
            ))}
        </ul>
        </div>
    )
    }
