import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

export default function TextReveal({ text, by = "words", as: Tag = "div", className = "", delay = 0 }) {
  const parts = by === "words" ? text.split(" ") : [...text];
  const step = by === "words" ? 0.06 : 0.03;
  return (
    <Tag className={className} aria-label={text}>
      {parts.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "-8%" }}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "115%" }, shown: { y: 0, transition: { duration: 0.9, ease, delay: delay + i * step } } }}
          >
            {p === " " ? "\u00A0" : p}
          </motion.span>
          {by === "words" && i < parts.length - 1 ? "\u00A0" : null}
        </motion.span>
      ))}
    </Tag>
  );
}