    import { useParams, Link } from 'react-router-dom'

    export default function ProyectoDetalle() {
    const { codigo } = useParams()

    const detallesProyectos = {
        '001': {
        nombre: 'Proyecto React',
        descripcion: 'Una aplicación SPA con React Router',
        tecnologias: ['React', 'React Router', 'Vite']
        },
        '002': {
        nombre: 'Tienda Online',
        descripcion: 'Plataforma de e-commerce moderna',
        tecnologias: ['React', 'Node.js', 'MongoDB']
        },
        '003': {
        nombre: 'Blog Personal',
        descripcion: 'Sistema de blog con comentarios',
        tecnologias: ['React', 'Firebase', 'Tailwind CSS']
        }
    }

    const proyecto = detallesProyectos[codigo]

    if (!proyecto) {
        return (
        <div>
            <h1>Proyecto no encontrado</h1>
            <p>El código del proyecto "{codigo}" no existe en nuestro portafolio</p>
            <Link to="/portafolio">Volver al Portafolio</Link>
        </div>
        )
    }

    return (
        <div>
        <h1>{proyecto.nombre}</h1>
        <p><strong>Código:</strong> {codigo}</p>
        <p><strong>Descripción:</strong> {proyecto.descripcion}</p>
        
        <h3>Tecnologías utilizadas:</h3>
        <ul>
            {proyecto.tecnologias.map((tech) => (
            <li key={tech}>{tech}</li>
            ))}
        </ul>

        <Link to="/portafolio">Volver al Portafolio</Link>
        </div>
    )
    }
