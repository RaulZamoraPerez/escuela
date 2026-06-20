import { Link } from 'react-router-dom';

const Actividades = () => {
    return (
        <main>
            <header className="header">
                <div className="contenedor contenido-header">
                    <div className="slogan">
                        <h1>Nuestras Actividades</h1>
                        <p>Formación integral para todos</p>
                    </div>
                </div>
            </header>

            {/* Talleres Técnicos */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Talleres Técnicos Especializados</h2>
                <p className="subtitle-section">Ofrecemos 15 talleres con equipamiento de última generación</p>
                <div className="grid-talleres">
                    <div className="taller-card">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Taller de Electrónica" />
                        <div className="taller-info">
                            <h3>Electrónica</h3>
                            <p>Circuitos, microcontroladores y sistemas digitales</p>
                            <span className="duracion">⏱️ 3 horas semanales</span>
                        </div>
                    </div>
                    <div className="taller-card">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Taller de Computación" />
                        <div className="taller-info">
                            <h3>Computación</h3>
                            <p>Programación, diseño gráfico y ofimática avanzada</p>
                            <span className="duracion">⏱️ 3 horas semanales</span>
                        </div>
                    </div>
                    <div className="taller-card">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Taller de Carpintería" />
                        <div className="taller-info">
                            <h3>Carpintería</h3>
                            <p>Diseño y construcción de muebles funcionales</p>
                            <span className="duracion">⏱️ 3 horas semanales</span>
                        </div>
                    </div>
                    <div className="taller-card">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Taller de Cocina" />
                        <div className="taller-info">
                            <h3>Gastronomía</h3>
                            <p>Técnicas culinarias y repostería profesional</p>
                            <span className="duracion">⏱️ 3 horas semanales</span>
                        </div>
                    </div>
                    <div className="taller-card">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Taller de Mecánica" />
                        <div className="taller-info">
                            <h3>Mecánica</h3>
                            <p>Mantenimiento automotriz y maquinaria industrial</p>
                            <span className="duracion">⏱️ 3 horas semanales</span>
                        </div>
                    </div>
                    <div className="taller-card">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Taller de Diseño" />
                        <div className="taller-info">
                            <h3>Diseño de Modas</h3>
                            <p>Confección, patronaje y diseño textil</p>
                            <span className="duracion">⏱️ 3 horas semanales</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Actividades Culturales */}
            <section className="actividades-culturales-section">
                <div className="contenedor">
                    <h2 className="text-center">Actividades Culturales y Artísticas</h2>
                    <div className="grid-culturales">
                        <div className="cultural-item">
                            <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Danza Folklórica" />
                            <div className="cultural-content">
                                <h3>🎭 Danza Folklórica</h3>
                                <p>Preservamos nuestras tradiciones mexicanas a través de bailes regionales y presentaciones en festivales culturales.</p>
                            </div>
                        </div>
                        <div className="cultural-item">
                            <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Música" />
                            <div className="cultural-content">
                                <h3>🎵 Talleres de Música</h3>
                                <p>Banda escolar, coro y talleres de instrumentos para desarrollar el talento musical de nuestros estudiantes.</p>
                            </div>
                        </div>
                        <div className="cultural-item">
                            <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Teatro" />
                            <div className="cultural-content">
                                <h3>🎬 Teatro y Oratoria</h3>
                                <p>Desarrollamos habilidades de expresión oral, trabajo en equipo y confianza a través del arte escénico.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Actividades Deportivas */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Actividades Deportivas</h2>
                <div className="grid-deportes">
                    <div className="deporte-card">
                        <span className="deporte-icon">⚽</span>
                        <h4>Fútbol</h4>
                        <p>Equipos varonil y femenil con participación en torneos interescolares</p>
                    </div>
                    <div className="deporte-card">
                        <span className="deporte-icon">🏀</span>
                        <h4>Básquetbol</h4>
                        <p>Entrenamientos técnicos y competencias regionales</p>
                    </div>
                    <div className="deporte-card">
                        <span className="deporte-icon">🏐</span>
                        <h4>Voleibol</h4>
                        <p>Desarrollo de trabajo en equipo y disciplina deportiva</p>
                    </div>
                    <div className="deporte-card">
                        <span className="deporte-icon">🏃</span>
                        <h4>Atletismo</h4>
                        <p>Carreras, saltos y lanzamientos en pista y campo</p>
                    </div>
                </div>
            </section>

            {/* Actividades Cívicas */}
            <section className="actividades-civicas">
                <div className="contenedor">
                    <h2 className="text-center">Formación Cívica y Patriótica</h2>
                    <div className="grid-civicas">
                        <div className="civica-item">
                            <img src="/img/secundaria 13/escolta bandera/escolta bandera.jpg" alt="Escolta" />
                            <h3>Escolta de Bandera</h3>
                            <p>Honores a nuestros símbolos patrios cada lunes con disciplina y orgullo nacional</p>
                        </div>
                        <div className="civica-item">
                            <img src="/img/secundaria 13/desfile/desfile con estandarte de la escuela muy  bello.jpg" alt="Desfiles" />
                            <h3>Desfiles Cívicos</h3>
                            <p>Participación en conmemoraciones patrias con contingentes escolares</p>
                        </div>
                        <div className="civica-item">
                            <img src="/img/secundaria 13/platicas/platicas.jpg" alt="Pláticas" />
                            <h3>Conferencias y Pláticas</h3>
                            <p>Expertos comparten conocimientos sobre valores, orientación vocacional y desarrollo personal</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Inscripciones */}
            <section className="cta-actividades">
                <div className="contenedor">
                    <h2>¿Listo para Formar Parte de Nuestra Comunidad?</h2>
                    <p>Inscríbete y descubre todo tu potencial en la Secundaria Técnica 13</p>
                    <Link to="/contacto" className="btn-cta-actividades">Solicita Información</Link>
                </div>
            </section>
        </main>
    );
};

export default Actividades;
