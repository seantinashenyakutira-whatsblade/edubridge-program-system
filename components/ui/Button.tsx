import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }: Props) {
  const base = 'rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50'
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg'
  }

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
    secondary: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
    ghost: 'bg-transparent text-blue-600 hover:bg-blue-50',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
    destructive: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800'
  }

  return (
    <button 
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} 
      {...props} 
    />
  )
}

export default Button
