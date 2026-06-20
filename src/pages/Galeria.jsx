import { useState, useEffect } from 'react';

const Galeria = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const slidesCount = 4;

    const moveCarousel = (direction) => {
        setCurrentIndex((prev) => {
            let nextIndex = prev + direction;
            if (nextIndex >= slidesCount) nextIndex = 0;
            if (nextIndex < 0) nextIndex = slidesCount - 1;
            return nextIndex;
        });
    };

    const currentSlide = (index) => {
        setCurrentIndex(index);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            moveCarousel(1);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main>
            <header className="header">
                <div className="contenedor contenido-header">
                    <div className="slogan">
                        <h1>Galería de Momentos</h1>
                        <p>Capturando nuestra historia</p>
                    </div>
                </div>
            </header>

            {/* Galería Instalaciones - MASONRY STYLE */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Nuestras Instalaciones</h2>
                <p className="subtitle-section">Espacios diseñados para el aprendizaje y desarrollo integral</p>
                <div className="galeria-masonry">
                    <div className="masonry-item tall">
                        <img src="/img/secundaria 13/sitios/entrada_escuela_fachada.jpg" alt="Fachada principal" />
                        <div className="galeria-overlay">
                            <h4>Fachada Principal</h4>
                            <p>Entrada de nuestra institución</p>
                        </div>
                    </div>
                    <div className="masonry-item wide">
                        <img src="/img/secundaria 13/sitios/pasillo2.jpg" alt="Fachada principal" />
                        <div className="galeria-overlay">
                            <h4>Fachada Principal</h4>
                            <p>Entrada de nuestra institución</p>
                        </div>
                    </div>
                    <div className="masonry-item">
                        <img src="/img/secundaria 13/sitios/cancha.jpg" alt="Canchas deportivas" />
                        <div className="galeria-overlay">
                            <h4>Canchas Deportivas</h4>
                            <p>Espacios para educación física</p>
                        </div>
                    </div>
                    <div className="masonry-item">
                        <img src="/img/secundaria 13/sitios/comedor.jpg" alt="Comedor escolar" />
                        <div className="galeria-overlay">
                            <h4>Comedor Escolar</h4>
                            <p>Área de alimentos</p>
                        </div>
                    </div>
                    <div className="masonry-item wide">
                        <img src="/img/secundaria 13/sitios/pasillo.jpg" alt="Pasillos" />
                        <div className="galeria-overlay">
                            <h4>Pasillos Amplios</h4>
                            <p>Circulación cómoda y segura</p>
                        </div>
                    </div>
                    <div className="masonry-item">
                        <img src="/img/secundaria 13/sitios/mural.jpg" alt="Murales" />
                        <div className="galeria-overlay">
                            <h4>Arte y Cultura</h4>
                            <p>Expresiones artísticas</p>
                        </div>
                    </div>
                    <div className="masonry-item tall">
                        <img src="/img/secundaria 13/sitios/patio 2.jpg" alt="Patio escolar" />
                        <div className="galeria-overlay">
                            <h4>Patio Escolar</h4>
                            <p>Área de convivencia</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Galería Actividades Culturales - CAROUSEL STYLE */}
            <section className="galeria-culturales">
                <div className="contenedor">
                    <h2 className="text-center">Actividades Culturales</h2>
                    <div className="carousel-container">
                        <button className="carousel-btn prev" onClick={() => moveCarousel(-1)}>❮</button>
                        <div className="carousel-wrapper">
                            <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)`, transition: 'transform 0.5s ease-in-out' }}>
                                <div className="carousel-slide" style={{ display: 'block' }}>
                                    <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Danza folklórica" />
                                    <div className="carousel-caption">
                                        <h4>Danza Folklórica</h4>
                                        <p>Preservando nuestras tradiciones mexicanas</p>
                                    </div>
                                </div>
                                <div className="carousel-slide" style={{ display: 'block' }}>
                                    <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Presentaciones" />
                                    <div className="carousel-caption">
                                        <h4>Presentaciones Artísticas</h4>
                                        <p>Talento estudiantil en cada evento</p>
                                    </div>
                                </div>
                                <div className="carousel-slide" style={{ display: 'block' }}>
                                    <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Festivales" />
                                    <div className="carousel-caption">
                                        <h4>Festivales Culturales</h4>
                                        <p>Celebraciones llenas de color y alegría</p>
                                    </div>
                                </div>
                                <div className="carousel-slide" style={{ display: 'block' }}>
                                    <img src="/img/secundaria 13/actividades culturales/baile tradicional.jpg" alt="Teatro" />
                                    <div className="carousel-caption">
                                        <h4>Teatro Escolar</h4>
                                        <p>Expresión artística y creatividad</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="carousel-btn next" onClick={() => moveCarousel(1)}>❯</button>
                        <div className="carousel-dots">
                            {[0, 1, 2, 3].map((index) => (
                                <span 
                                    key={index} 
                                    className={`dot ${currentIndex === index ? 'active' : ''}`} 
                                    onClick={() => currentSlide(index)}
                                ></span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Galería Eventos Cívicos */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Eventos Cívicos y Patrióticos</h2>
                <div className="grid-galeria">
                    <div className="galeria-item">
                        <img src="/img/secundaria 13/escolta bandera/escolta bandera.jpg" alt="Escolta" />
                        <div className="galeria-overlay">
                            <h4>Escolta de Bandera</h4>
                            <p>Honores a la bandera</p>
                        </div>
                    </div>
                    <div className="galeria-item">
                        <img src="/img/secundaria 13/desfile/desfile con estandarte de la escuela muy  bello.jpg" alt="Desfile" />
                        <div className="galeria-overlay">
                            <h4>Desfiles Cívicos</h4>
                            <p>Conmemoraciones patrias</p>
                        </div>
                    </div>
                    <div className="galeria-item">
                        <img src="/img/secundaria 13/desfile/desfile con estandarte de la escuela muy  bello.jpg" alt="Contingente" />
                        <div className="galeria-overlay">
                            <h4>Contingente Escolar</h4>
                            <p>Orgullo institucional</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Galería Graduaciones */}
            <section className="galeria-graduaciones">
                <div className="contenedor">
                    <h2 className="text-center">Graduaciones</h2>
                    <p className="subtitle-section">Celebrando el éxito de nuestros egresados</p>
                    <div className="grid-galeria">
                        <div className="galeria-item">
                            <img src="/img/secundaria 13/graduacion/graduacion.jpg" alt="Ceremonia de graduación" />
                            <div className="galeria-overlay">
                                <h4>Ceremonia de Graduación</h4>
                                <p>Momento especial</p>
                            </div>
                        </div>
                        <div className="galeria-item">
                            <img src="/img/secundaria 13/graduacion/graduacion.jpg" alt="Generación graduada" />
                            <div className="galeria-overlay">
                                <h4>Nuevos Egresados</h4>
                                <p>Listos para el futuro</p>
                            </div>
                        </div>
                        <div className="galeria-item">
                            <img src="/img/secundaria 13/graduacion/graduacion.jpg" alt="Clausura" />
                            <div className="galeria-overlay">
                                <h4>Clausura del Ciclo</h4>
                                <p>Fin de etapa, inicio de sueños</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Galería Actividades en Aula */}
            <section className="contenedor mt-5">
                <h2 className="text-center">Vida Académica</h2>
                <div className="grid-galeria">
                    <div className="galeria-item">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Clases" />
                        <div className="galeria-overlay">
                            <h4>En el Aula</h4>
                            <p>Aprendizaje activo</p>
                        </div>
                    </div>
                    <div className="galeria-item">
                        <img src="/img/secundaria 13/clases/clases.jpg" alt="Talleres" />
                        <div className="galeria-overlay">
                            <h4>Talleres Técnicos</h4>
                            <p>Práctica profesional</p>
                        </div>
                    </div>
                    <div className="galeria-item">
                        <img src="/img/secundaria 13/platicas/platicas.jpg" alt="Conferencias" />
                        <div className="galeria-overlay">
                            <h4>Conferencias</h4>
                            <p>Formación integral</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Galería Juntas y Comunidad */}
            <section className="galeria-comunidad">
                <div className="contenedor">
                    <h2 className="text-center">Comunidad Educativa</h2>
                    <div className="grid-galeria">
                        <div className="galeria-item">
                            <img src="/img/secundaria 13/juntas padres de familia/junta padres de familia.jpg" alt="Juntas" />
                            <div className="galeria-overlay">
                                <h4>Juntas de Padres</h4>
                                <p>Comunicación escuela-familia</p>
                            </div>
                        </div>
                        <div className="galeria-item">
                            <img src="/img/secundaria 13/juntas padres de familia/junta padres de familia.jpg" alt="Reuniones" />
                            <div className="galeria-overlay">
                                <h4>Reuniones Informativas</h4>
                                <p>Colaboración constante</p>
                            </div>
                        </div>
                        <div className="galeria-item">
                            <img src="/img/secundaria 13/juntas padres de familia/junta padres de familia.jpg" alt="Comunidad" />
                            <div className="galeria-overlay">
                                <h4>Comunidad Unida</h4>
                                <p>Trabajando juntos</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Galeria;
