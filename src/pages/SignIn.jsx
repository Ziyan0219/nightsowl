import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock } from 'lucide-react'
import Logo from '../components/Logo'
import Input from '../components/Input'
import Button from '../components/Button'

const SignIn = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignIn = (e) => {
    e.preventDefault()
    // Simple validation for demo
    if (email && password) {
      navigate('/home')
    }
  }

  // Staggered animation for form elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center p-4">
      {/* Background with gradient and noise */}
      <div className="absolute inset-0 gradient-night" />
      <div className="absolute inset-0 gradient-radial" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Subtle starfield effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-text-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Owl silhouette watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-accent-primary/20 blur-3xl" />
      </div>

      {/* Sign In Form */}
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-12">
          <Logo size="large" animate={true} />
        </motion.div>

        <motion.form
          onSubmit={handleSignIn}
          className="space-y-5"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <Input
              type="email"
              placeholder="Email or Phone"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
            />
          </motion.div>

          <motion.div variants={itemVariants} className="pt-2">
            <Button type="submit" variant="primary">
              Sign In
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="text-center pt-4"
          >
            <p className="text-text-secondary font-body text-sm">
              Don't have an account?{' '}
              <button
                type="button"
                className="text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
              >
                Sign up
              </button>
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="pt-4"
          >
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-text-tertiary/20" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-bg-base text-text-tertiary font-body">
                  Or continue with
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
            <Button variant="secondary" type="button">
              Google
            </Button>
            <Button variant="secondary" type="button">
              Apple
            </Button>
          </motion.div>
        </motion.form>

        {/* Footer text */}
        <motion.p
          variants={itemVariants}
          className="text-center text-text-tertiary text-xs font-body mt-8 leading-relaxed"
        >
          By signing in, you agree to our Terms of Service and Privacy Policy
        </motion.p>
      </motion.div>
    </div>
  )
}

export default SignIn
