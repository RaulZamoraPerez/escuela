import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[9999] overflow-hidden">
      
      {/* Contenedor con altura fija para ignorar el espacio transparente gigante del SVG */}
      <div className="relative flex justify-center items-center h-32 sm:h-40 md:h-48 w-full">
        
        {/* Logo base (fondo atenuado y en escala de grises) */}
        <img 
          src="/img/icono/logo (2)-convertido-de-png.svg" 
          alt="EST 13 Logo Base" 
          className="w-64 sm:w-80 md:w-96 opacity-[0.08] grayscale absolute" 
        />

        {/* Logo superpuesto con animación de barrido (sweep) de izquierda a derecha */}
        <motion.div 
          className="absolute w-64 sm:w-80 md:w-96"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ 
            duration: 2.2, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
           <img 
            src="/img/icono/logo (2)-convertido-de-png.svg" 
            alt="Cargando Técnica 13..." 
            className="w-full h-auto" 
          />
        </motion.div>
      </div>

      {/* Texto de carga minimalista y elegante */}
      <motion.div 
        className="mt-6 flex flex-col items-center"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-[#611224] text-sm md:text-base uppercase tracking-[0.3em] font-bold text-center">
          Cargando...
        </p>
      </motion.div>
      
    </div>
  );
}
