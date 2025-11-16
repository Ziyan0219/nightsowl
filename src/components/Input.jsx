import React from 'react'
import { motion } from 'framer-motion'

const Input = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  icon: Icon,
  className = ''
}) => {
  return (
    <div className="relative w-full">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
          <Icon size={20} />
        </div>
      )}
      <motion.input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`
          w-full h-[56px] px-4 ${Icon ? 'pl-12' : ''}
          bg-bg-elevated/50 backdrop-blur-sm
          border-2 border-transparent
          rounded-lg
          text-text-primary placeholder-text-tertiary
          font-body text-base
          focus:outline-none focus:border-accent-primary
          transition-all duration-300
          ${className}
        `}
        whileFocus={{ scale: 1.01 }}
      />
    </div>
  )
}

export default Input
