'use client';

import { motion } from 'framer-motion';

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ContactForm() {
  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}>
      <motion.h1 variants={fadeUp}>Contact</motion.h1>
      <motion.form className="contact-form" variants={stagger}>
        <motion.div className="form-group" variants={fadeUp}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" />
        </motion.div>
        <motion.div className="form-group" variants={fadeUp}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Your email" />
        </motion.div>
        <motion.div className="form-group" variants={fadeUp}>
          <label htmlFor="comment">Comment</label>
          <textarea id="comment" name="comment" rows="6" placeholder="Your message" />
        </motion.div>
        <motion.button type="submit" className="submit-btn" variants={fadeUp}>
          Send Message
        </motion.button>
      </motion.form>
    </motion.div>
  );
}
