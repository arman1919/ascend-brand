import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

const Logo = ({ className = "", onClick }: LogoProps) => {
  return (
    <motion.div
      className={`flex items-center gap-2 cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Logo Mark */}
      <div className="relative w-10 h-10 flex items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer hexagon */}
          <path
            d="M20 2L36.6 11V29L20 38L3.4 29V11L20 2Z"
            stroke="hsl(72 95% 56%)"
            strokeWidth="2"
            fill="none"
          />
          {/* Inner arrow pointing up-right */}
          <path
            d="M14 26L26 14M26 14H18M26 14V22"
            stroke="hsl(72 95% 56%)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {/* Logo Text */}
      <span className="font-display text-2xl font-bold text-foreground tracking-tight">
        Nexora
      </span>
    </motion.div>
  );
};

export default Logo;
