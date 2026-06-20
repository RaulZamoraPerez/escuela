const Contacto = () => {
    return (
        <main>
            <header className="header">
                <div className="contenedor contenido-header">
                    <div className="slogan">
                        <h1>Contacta con Nosotros</h1>
                        <p>Estamos aquí para ayudarte</p>
                    </div>
                </div>
            </header>

            {/* Información de Contacto */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Información de Contacto</h2>
                <div className="grid-contacto-info">
                    <div className="contacto-card">
                        <div className="contacto-icon">📍</div>
                        <h3>Dirección</h3>
                        <p>Calle Principal #123<br />Colonia Centro<br />Ciudad, Estado, CP 00000</p>
                    </div>
                    <div className="contacto-card">
                        <div className="contacto-icon">📞</div>
                        <h3>Teléfono</h3>
                        <p>Oficina: (55) 1234-5678<br />Dirección: (55) 8765-4321<br />Lun - Vie: 7:00 AM - 3:00 PM</p>
                    </div>
                    <div className="contacto-card">
                        <div className="contacto-icon">✉️</div>
                        <h3>Correo Electrónico</h3>
                        <p>informes@secundaria13.edu.mx<br />direccion@secundaria13.edu.mx<br />Respuesta en 24-48 hrs</p>
                    </div>
                </div>
            </section>

            {/* Formulario de Contacto */}
            <section className="formulario-contacto-section">
                <div className="contenedor">
                    <h2 className="text-center">Envíanos un Mensaje</h2>
                    <p className="subtitle-section">Completa el formulario y nos pondremos en contacto contigo</p>
                    <form className="formulario-contacto" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="nombre">Nombre Completo *</label>
                                <input type="text" id="nombre" name="nombre" required placeholder="Tu nombre completo" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Correo Electrónico *</label>
                                <input type="email" id="email" name="email" required placeholder="tu@email.com" />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="telefono">Teléfono *</label>
                                <input type="tel" id="telefono" name="telefono" required placeholder="(55) 1234-5678" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="asunto">Asunto *</label>
                                <select id="asunto" name="asunto" required defaultValue="">
                                    <option value="" disabled>Selecciona un asunto</option>
                                    <option value="informes">Informes de Inscripción</option>
                                    <option value="talleres">Información de Talleres</option>
                                    <option value="becas">Becas y Apoyos</option>
                                    <option value="eventos">Eventos y Actividades</option>
                                    <option value="quejas">Quejas y Sugerencias</option>
                                    <option value="otro">Otro</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="mensaje">Mensaje *</label>
                            <textarea id="mensaje" name="mensaje" rows="6" required placeholder="Escribe tu mensaje aquí..."></textarea>
                        </div>
                        <div className="form-group">
                            <button type="submit" className="btn-enviar">Enviar Mensaje</button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Horarios de Atención */}
            <section className="contenedor mt-5 horarios-atencion">
                <h2 className="text-center">Horarios de Atención</h2>
                <div className="grid-horarios">
                    <div className="horario-card">
                        <h3>📚 Oficinas Administrativas</h3>
                        <p><strong>Lunes a Viernes:</strong> 7:00 AM - 3:00 PM</p>
                        <p><strong>Sábados:</strong> Cerrado</p>
                        <p><strong>Domingos:</strong> Cerrado</p>
                    </div>
                    <div className="horario-card">
                        <h3>🎓 Informes de Inscripción</h3>
                        <p><strong>Lunes a Viernes:</strong> 8:00 AM - 2:00 PM</p>
                        <p><strong>Periodo de inscripciones:</strong> Febrero - Marzo</p>
                        <p><strong>Cita previa recomendada</strong></p>
                    </div>
                    <div className="horario-card">
                        <h3>📞 Atención Telefónica</h3>
                        <p><strong>Lunes a Viernes:</strong> 8:00 AM - 2:30 PM</p>
                        <p><strong>Recesos:</strong> 10:30 AM - 11:00 AM</p>
                        <p><strong>Emergencias:</strong> Extensión 101</p>
                    </div>
                </div>
            </section>

            {/* Mapa (Placeholder) */}
            <section className="mapa-section">
                <div className="contenedor">
                    <h2 className="text-center">Cómo Llegar</h2>
                    <div className="mapa-placeholder">
                        <div className="mapa-content">
                            <h3>📍 Ubicación</h3>
                            <p>Nos encontramos en una zona céntrica con fácil acceso en transporte público y automóvil.</p>
                            <p><strong>Referencias:</strong></p>
                            <ul>
                                <li>A 2 cuadras del mercado municipal</li>
                                <li>Cerca de la parada de autobús "Centro"</li>
                                <li>Frente al parque principal</li>
                            </ul>
                            <p><strong>Transporte Público:</strong> Rutas 5, 12, 18, 25</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Preguntas Frecuentes */}
            <section className="contenedor mt-5 preguntas-frecuentes">
                <h2 className="text-center">Preguntas Frecuentes</h2>
                <div className="faq-container">
                    <div className="faq-item">
                        <h4>¿Cuándo son las inscripciones?</h4>
                        <p>El periodo de inscripciones es de febrero a marzo de cada año. Se recomienda agendar cita con anticipación.</p>
                    </div>
                    <div className="faq-item">
                        <h4>¿Qué documentos necesito para inscribir a mi hijo/a?</h4>
                        <p>Certificado de primaria, acta de nacimiento, CURP, comprobante de domicilio, cartilla de vacunación y fotografías recientes.</p>
                    </div>
                    <div className="faq-item">
                        <h4>¿Ofrecen becas o apoyos económicos?</h4>
                        <p>Sí, contamos con programas de becas académicas, deportivas y de apoyo económico. Consulta requisitos en oficinas administrativas.</p>
                    </div>
                    <div className="faq-item">
                        <h4>¿Cuál es el costo de inscripción y colegiaturas?</h4>
                        <p>Al ser una escuela pública, no se cobran colegiaturas. Solo se solicita una cuota de inscripción voluntaria.</p>
                    </div>
                    <div className="faq-item">
                        <h4>¿Qué talleres técnicos ofrecen?</h4>
                        <p>Ofrecemos 15 talleres especializados: electrónica, computación, carpintería, gastronomía, mecánica, diseño de modas, entre otros.</p>
                    </div>
                    <div className="faq-item">
                        <h4>¿Tienen servicio de comedor?</h4>
                        <p>Sí, contamos con comedor escolar donde los estudiantes pueden llevar y consumir sus alimentos en un ambiente seguro.</p>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="cta-contacto-final">
                <div className="contenedor">
                    <h2>¿Tienes más preguntas?</h2>
                    <p>Visítanos o llámanos, con gusto te atenderemos</p>
                    <div className="cta-buttons-contacto">
                        <a href="tel:5512345678" className="btn-cta-phone">📞 Llamar Ahora</a>
                        <a href="mailto:informes@secundaria13.edu.mx" className="btn-cta-email">✉️ Enviar Email</a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contacto;
