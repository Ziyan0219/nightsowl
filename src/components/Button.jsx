import React from 'react'
import { motion } from 'framer-motion'

const Button = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  type = 'button',
  disabled = false
}) => {
  const baseStyles = "w-full min-h-[48px] rounded-lg font-body font-medium text-base transition-all duration-300"

  const variants = {
    primary: "bg-accent-primary text-bg-base hover:shadow-lg hover:shadow-accent-primary/30 active:scale-[0.98]",
    secondary: "bg-transparent border-2 border-text-secondary text-text-primary hover:border-accent-primary hover:text-accent-primary backdrop-blur-sm",
    danger: "bg-accent-alert text-white hover:shadow-lg hover:shadow-accent-alert/30 active:scale-[0.98]"
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
    >
      {children}
    </motion.button>
  )
}

export default Button
