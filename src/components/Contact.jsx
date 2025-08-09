import { motion } from "framer-motion";



// Must add the Form to submit these details and store in the Forms.

export default function Contact() {
  return (
    <section id="contact">
      <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        Contact
      </motion.h2>
      <input type="text" placeholder="Your Name" />
      <input type="email" placeholder="Your Email" />
      <textarea placeholder="Your Message :)" rows="4"></textarea>
      <button>Send</button>
    </section>
  );
}
