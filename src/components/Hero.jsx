import { motion } from "framer-motion";

export default function Hero() {


    const scrollToContact = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="hero">
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        Welcome to My Portfolio
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        Hey All, This is Kowshik Reddy Mendu, a enthusiast who loves bloking CyberSecurity and Artificial Intelligence.
      </motion.p>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        Clean. Minimal. Simple.
      </motion.p>
      <br/>
      
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}  onClick={scrollToContact} >
        Get in Touch
      </motion.button>
    </section>
  );
}
