'use client';

import { useState } from 'react';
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
  const [form, setForm] = useState({ name: '', email: '', comment: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setStatus('success');
      setForm({ name: '', email: '', comment: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message);
    }
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}>
      <motion.h1 variants={fadeUp}>Contact</motion.h1>
      <motion.form className="contact-form" variants={stagger} onSubmit={handleSubmit}>
        <motion.div className="form-group" variants={fadeUp}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </motion.div>
        <motion.div className="form-group" variants={fadeUp}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </motion.div>
        <motion.div className="form-group" variants={fadeUp}>
          <label htmlFor="comment">Comment</label>
          <textarea
            id="comment"
            name="comment"
            rows="6"
            placeholder="Your message"
            value={form.comment}
            onChange={handleChange}
            required
          />
        </motion.div>
        <motion.button
          type="submit"
          className="submit-btn"
          variants={fadeUp}
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </motion.button>

        {status === 'success' && (
          <p className="form-feedback success">Message sent! We'll get back to you soon.</p>
        )}
        {status === 'error' && (
          <p className="form-feedback error">{errorMsg}</p>
        )}
      </motion.form>
    </motion.div>
  );
}
