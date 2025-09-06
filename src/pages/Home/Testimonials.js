import React from "react";
import Gallery from "react-photo-gallery";
import { motion } from "framer-motion";
import "./Testimonials.css";
import { IMAGES } from "./TestimonialsData"; // update IMAGES to match new format

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const Testimonials = () => {
  return (
    <motion.div
      className="testimonial-wrapper"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2 
        className="section-title"
        variants={fadeInUp}
      >
        Testimonials
      </motion.h2>

      <motion.div variants={fadeInUp}>
        <Gallery photos={IMAGES} />
      </motion.div>
    </motion.div>
  );
};

export default Testimonials;
