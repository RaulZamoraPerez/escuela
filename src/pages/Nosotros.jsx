const Nosotros = () => {
    return (
        <main>
            <header className="header">
                <div className="contenedor contenido-header">
                    <div className="slogan">
                        <h1>Conoce Nuestra Historia</h1>
                        <p>Más de 40 años formando líderes</p>
                    </div>
                </div>
            </header>

            {/* Sección Historia */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Nuestra Historia</h2>
                <div className="nosotros-content">
                    <div className="nosotros-texto">
                        <p>La <strong>Secundaria Técnica 13</strong> fue fundada con la misión de ofrecer educación técnica de calidad a los jóvenes de nuestra comunidad. Con más de 40 años de experiencia, nos hemos consolidado como una institución líder en formación integral.</p>
                        <p>Nuestro compromiso es preparar estudiantes competentes, con sólidos valores cívicos y patrióticos, capacitados para enfrentar los retos del bachillerato y la vida profesional.</p>
                        <p>A lo largo de nuestra trayectoria, hemos graduado a más de 500 estudiantes exitosos que hoy destacan en distintas áreas profesionales y técnicas.</p>
                    </div>
                    <div className="nosotros-imagen">
                        <img src="/img/secundaria 13/sitios/entrada_escuela_fachada.jpg" alt="Fachada Secundaria Técnica 13" />
                    </div>
                </div>
            </section>

            {/* Sección Misión y Visión */}
            <section className="mision-vision">
                <div className="contenedor">
                    <div className="grid-mision-vision">
                        <div className="mision-card">
                            <div className="icon">🎯</div>
                            <h3>Misión</h3>
                            <p>Formar estudiantes integrales con educación técnica de excelencia, fomentando valores cívicos, patrióticos y el desarrollo de competencias que les permitan destacar académica y profesionalmente.</p>
                        </div>
                        <div className="vision-card">
                            <div className="icon">🔭</div>
                            <h3>Visión</h3>
                            <p>Ser reconocidos como la mejor institución de educación técnica secundaria, líder en formación integral, innovación educativa y desarrollo de talento comprometido con el progreso de México.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sección Valores */}
            <section className="contenedor mt-5 valores-institucionales">
                <h2 className="text-center">Nuestros Valores</h2>
                <div className="grid-valores-institucionales">
                    <div className="valor-item-inst">
                        <span className="valor-icon">🏅</span>
                        <h4>Excelencia</h4>
                        <p>Buscamos la mejora continua en todo lo que hacemos</p>
                    </div>
                    <div className="valor-item-inst">
                        <span className="valor-icon">🤝</span>
                        <h4>Respeto</h4>
                        <p>Valoramos la diversidad y dignidad de cada persona</p>
                    </div>
                    <div className="valor-item-inst">
                        <span className="valor-icon">💪</span>
                        <h4>Responsabilidad</h4>
                        <p>Asumimos el compromiso con nuestra comunidad</p>
                    </div>
                    <div className="valor-item-inst">
                        <span className="valor-icon">🇲🇽</span>
                        <h4>Patriotismo</h4>
                        <p>Formamos ciudadanos orgullosos de su país</p>
                    </div>
                    <div className="valor-item-inst">
                        <span className="valor-icon">🎓</span>
                        <h4>Integridad</h4>
                        <p>Actuamos con honestidad y transparencia</p>
                    </div>
                    <div className="valor-item-inst">
                        <span className="valor-icon">🌟</span>
                        <h4>Innovación</h4>
                        <p>Adoptamos nuevas metodologías educativas</p>
                    </div>
                </div>
            </section>

            {/* Sección Equipo Directivo */}
            <section className="equipo-directivo">
                <div className="contenedor">
                    <h2 className="text-center">Equipo Directivo</h2>
                    <div className="grid-equipo">
                        <div className="miembro-equipo">
                            <div className="foto-placeholder">👨‍💼</div>
                            <h4>Dirección General</h4>
                            <p>Liderazgo comprometido con la excelencia educativa</p>
                        </div>
                        <div className="miembro-equipo">
                            <div className="foto-placeholder">👩‍🏫</div>
                            <h4>Subdirección Académica</h4>
                            <p>Coordinación de programas educativos de calidad</p>
                        </div>
                        <div className="miembro-equipo">
                            <div className="foto-placeholder">👨‍🔧</div>
                            <h4>Coordinación Técnica</h4>
                            <p>Desarrollo de talleres especializados</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Nosotros;
