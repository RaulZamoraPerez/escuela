import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel';

const StatCounter = ({ end, duration, label, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }, [isVisible, end, duration]);

    return (
        <div className="estadistica" ref={ref}>
            <div className="numero">{count}{suffix}</div>
            <div className="descripcion">{label}</div>
        </div>
    );
};

const Home = () => {
    return (
        <main>
            <HeroCarousel />

            {/* Sección de Propuesta de Valor Rediseñada */}
            <section className="relative py-[80px] bg-gradient-to-b from-gray-50 to-white overflow-hidden">
                {/* Decorative background blur */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#0A9782]/10 rounded-full blur-[80px]"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#0A9782]/10 rounded-full blur-[80px]"></div>
                </div>

                <div className="max-w-[1280px] mx-auto px-[24px] relative z-10">
                    <div className="text-center max-w-[800px] mx-auto mb-[60px]">
                        <h2 className="text-[36px] md:text-[48px] font-extrabold text-gray-900 tracking-tight mb-[24px] leading-tight">
                            Forjando el Futuro de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A9782] to-[#056052]">México</span>
                        </h2>
                        <p className="text-[18px] md:text-[20px] text-gray-600 leading-relaxed font-light">
                            Transformamos el potencial de nuestros jóvenes en habilidades reales, preparándolos con excelencia técnica y valores sólidos para la vida profesional y académica.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
                        {/* Card 1 */}
                        <div className="group bg-white rounded-2xl p-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(10,151,130,0.1)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[100px] h-[100px] bg-gradient-to-br from-[#0A9782]/10 to-transparent rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
                            <div className="w-[60px] h-[60px] rounded-xl bg-[#0A9782]/10 flex items-center justify-center text-[#0A9782] mb-[24px] group-hover:bg-[#0A9782] group-hover:text-white transition-colors duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-[32px] h-[32px]">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
                                </svg>
                            </div>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-[16px] group-hover:text-[#0A9782] transition-colors duration-300">Talleres Especializados</h3>
                            <p className="text-[16px] text-gray-600 leading-relaxed">
                                Infraestructura de vanguardia para dominar disciplinas técnicas clave.
                            </p>
                        </div>
                        
                        {/* Card 2 */}
                        <div className="group bg-white rounded-2xl p-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(10,151,130,0.1)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[100px] h-[100px] bg-gradient-to-br from-[#0A9782]/10 to-transparent rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
                            <div className="w-[60px] h-[60px] rounded-xl bg-[#0A9782]/10 flex items-center justify-center text-[#0A9782] mb-[24px] group-hover:bg-[#0A9782] group-hover:text-white transition-colors duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-[32px] h-[32px]">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.49-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                                </svg>
                            </div>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-[16px] group-hover:text-[#0A9782] transition-colors duration-300">Excelencia Docente</h3>
                            <p className="text-[16px] text-gray-600 leading-relaxed">
                                Educadores comprometidos con la formación integral y académica.
                            </p>
                        </div>
                        
                        {/* Card 3 */}
                        <div className="group bg-white rounded-2xl p-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(10,151,130,0.1)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[100px] h-[100px] bg-gradient-to-br from-[#0A9782]/10 to-transparent rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
                            <div className="w-[60px] h-[60px] rounded-xl bg-[#0A9782]/10 flex items-center justify-center text-[#0A9782] mb-[24px] group-hover:bg-[#0A9782] group-hover:text-white transition-colors duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-[32px] h-[32px]">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.866 8.21 8.21 0 0 0 3 2.48Z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
                                </svg>
                            </div>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-[16px] group-hover:text-[#0A9782] transition-colors duration-300">Formación Integral</h3>
                            <p className="text-[16px] text-gray-600 leading-relaxed">
                                Arte, deporte y cultura como pilares del desarrollo humano.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sección de Estadísticas */}
            <section className="estadisticas">
                <div className="contenedor">
                    <h2 className="text-center">Nuestra Trayectoria de Éxito</h2>
                    <div className="grid-estadisticas">
                        <StatCounter end={40} duration={2000} label="Años de Experiencia" suffix="+" />
                        <StatCounter end={95} duration={2000} label="Índice de Aprobación" suffix="%" />
                        <StatCounter end={500} duration={2000} label="Egresados Exitosos" suffix="+" />
                        <StatCounter end={15} duration={1500} label="Talleres Especializados" />
                    </div>
                </div>
            </section>

            {/* Programas Académicos */}
            <section className="py-[80px] bg-gray-50">
                <div className="max-w-[1280px] mx-auto px-[24px]">
                    <div className="text-center max-w-[800px] mx-auto mb-[60px]">
                        <h2 className="text-[36px] md:text-[48px] font-extrabold text-[#611224] tracking-tight mb-[16px]">Oferta Académica Excepcional</h2>
                        <p className="text-[18px] text-gray-600 leading-relaxed font-light">Descubre las áreas donde nuestros estudiantes desarrollan su máximo potencial tecnológico y creativo.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
                        
                        <Link to="/nosotros" className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(97,18,36,0.2)] transition-all duration-300 hover:-translate-y-2 block">
                            <img src="/img/secundaria 13/cards/comedor escolar.png" alt="Comedor Escolar" className="w-full h-auto object-cover" />
                        </Link>
                        
                        <Link to="/actividades" className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(97,18,36,0.2)] transition-all duration-300 hover:-translate-y-2 block">
                            <img src="/img/secundaria 13/cards/danza y cultura.png" alt="Desarrollo Cultural" className="w-full h-auto object-cover" />
                        </Link>
                        
                        <Link to="/actividades" className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(97,18,36,0.2)] transition-all duration-300 hover:-translate-y-2 block">
                            <img src="/img/secundaria 13/cards/ChatGPT Image 19 jun 2026, 21_19_13.png" alt="Programa Escolar" className="w-full h-auto object-cover" />
                        </Link>
                        
                    </div>
                </div>
            </section>

            {/* Nueva Sección: Testimonios */}
            <section className="testimonios">
                <div className="contenedor">
                    <h2 className="text-center">Orgullo Técnico 13</h2>
                    <p className="subtitle text-center" style={{ marginBottom: '4rem' }}>Lo que nuestra comunidad dice sobre nosotros.</p>
                    <div className="grid-testimonios">
                        <div className="testimonio-card">
                            <div className="testimonio-quote">"</div>
                            <p className="testimonio-texto">La disciplina y los conocimientos del taller de ofimática me abrieron las puertas en la prepa. ¡Siempre llevaré a mi Técnica 13 en el corazón!</p>
                            <div className="testimonio-autor">
                                <h4>Carlos M.</h4>
                                <span>Egresado Generación 2021</span>
                            </div>
                        </div>
                        <div className="testimonio-card">
                            <div className="testimonio-quote">"</div>
                            <p className="testimonio-texto">Como madre, me da mucha tranquilidad saber que mis hijos están en un ambiente seguro, donde les enseñan respeto y responsabilidad todos los días.</p>
                            <div className="testimonio-autor">
                                <h4>Laura G.</h4>
                                <span>Madre de Familia</span>
                            </div>
                        </div>
                        <div className="testimonio-card">
                            <div className="testimonio-quote">"</div>
                            <p className="testimonio-texto">Participar en la banda de guerra me enseñó lo que significa el trabajo en equipo y el compromiso. Los profesores son increíbles.</p>
                            <div className="testimonio-autor">
                                <h4>Andrea R.</h4>
                                <span>Alumna de 3er Grado</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Llamado a la Acción */}
            <section className="cta-inscripciones">
                <div className="contenedor">
                    <div className="cta-content">
                        <div className="cta-texto">
                            <h2>Da el Siguiente Paso</h2>
                            <h3>Inscripciones Abiertas 2025-2026</h3>
                            <p>Asegura el futuro de tus hijos en una institución con prestigio comprobado y más de 40 años formando a los líderes del mañana.</p>
                            <div className="cta-beneficios">
                                <div className="beneficio">✓ Orientación vocacional personalizada</div>
                                <div className="beneficio">✓ Trámite ágil y transparente</div>
                                <div className="beneficio">✓ Ambiente seguro y formativo</div>
                            </div>
                        </div>
                        <div className="cta-acciones">
                            <Link to="/contacto" className="btn-cta-principal">Iniciar Proceso</Link>
                            <Link to="/galeria" className="btn-cta-secundario">Conoce las Instalaciones</Link>
                            <div className="contacto-directo">
                                <p><strong>¿Dudas sobre la admisión?</strong></p>
                                <p>Llámanos y te asesoramos paso a paso.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
