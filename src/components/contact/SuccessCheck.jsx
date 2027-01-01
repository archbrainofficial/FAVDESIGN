import { motion } from "framer-motion";

export default function SuccessCheck() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
        <motion.circle cx="48" cy="48" r="44" stroke="#0a1cff" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
        <motion.path d="M28 50 L43 65 L69 34" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
      </svg>
      <h3 className="mt-8 text-3xl font-semibold">Message received.</h3>
      <p className="mt-3 max-w-sm text-muted-foreground">Thank you for reaching out. Favour will get back to you soon.</p>
    </motion.div>
  );
}