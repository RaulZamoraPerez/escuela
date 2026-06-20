import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer mt-5">
            <div className="contenedor">
                <div className="barra">
                    <div className="logo">
                        <h1 className="nombre-sitio">
                            Secundaria Técnica<span> 13</span>
                        </h1>
                    </div>

                    <div className="contacto">
                        <nav className="navegacion">
                            <Link className="link" to="/">Inicio</Link>
                            <Link className="link" to="/nosotros">Nosotros</Link>
                            <Link className="link" to="/actividades">Actividades</Link>
                            <Link className="link" to="/galeria">Galería</Link>
                            <Link className="link" to="/contacto">Contacto</Link>
                        </nav>
                    </div>
                </div>
            </div>

            <p className="copyright">Todos los derechos reservados &copy; </p>
        </footer>
    );
};

export default Footer;
