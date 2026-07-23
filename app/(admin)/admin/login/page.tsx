'use client'

import { useActionState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { useState } from 'react'
import { loginAdmin } from '@/lib/actions/auth'
import { cn } from '@/lib/utils/cn'
import type { FormState } from '@/types'

const initialState: FormState = {
  success: false,
  error: null,
  message: null,
}

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAdmin,
    initialState
  )
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-[#3D1F5E] flex items-center justify-center p-6">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,#C9A84C,transparent_60%)]" />

      {/* Login Card */}
      <div className="relative w-full max-w-md bg-[#FFFDF9] rounded-modal shadow-stancyLg p-8 md:p-10 flex flex-col gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-16 h-16 rounded-full bg-[#3D1F5E] flex items-center justify-center shadow-stancyMd">
            <Lock size={24} className="text-[#C9A84C]" />
          </div>
          <div>
            <h1 className="font-display font-light text-3xl text-[#3D1F5E]">
              STANCY
            </h1>
            <p className="font-body text-xs text-[#9B8EA0] tracking-widest uppercase mt-1">
              Admin Portal
            </p>
          </div>
        </div>

        {/* Gold Divider */}
        <div className="gold-divider" />

        {/* Error Message */}
        {state.error && (
          <div className="bg-red-50 border border-red-200 rounded-btn px-4 py-3 flex items-center gap-2">
            <span className="font-body text-sm text-red-600">
              {state.error}
            </span>
          </div>
        )}

        {/* Form */}
        <form action={formAction} className="flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="font-body text-xs tracking-widest uppercase text-[#9B8EA0]"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@stancy.com"
              className={cn(
                'w-full px-4 py-3 rounded-btn',
                'border border-[#E8D5C4]',
                'font-body text-sm text-[#2C2C2C]',
                'bg-[#FAF6F1]',
                'focus:outline-none focus:border-[#3D1F5E]',
                'placeholder:text-[#9B8EA0]',
                'transition-colors duration-200'
              )}
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="font-body text-xs tracking-widest uppercase text-[#9B8EA0]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Password"
                className={cn(
                  'w-full px-4 py-3 pr-12 rounded-btn',
                  'border border-[#E8D5C4]',
                  'font-body text-sm text-[#2C2C2C]',
                  'bg-[#FAF6F1]',
                  'focus:outline-none focus:border-[#3D1F5E]',
                  'placeholder:text-[#9B8EA0]',
                  'transition-colors duration-200'
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B8EA0] hover:text-[#3D1F5E] transition-colors duration-200"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isPending}
            className={cn(
              'w-full py-3 rounded-btn',
              'bg-[#3D1F5E] text-[#FAF6F1]',
              'font-body text-sm tracking-widest uppercase',
              'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
              'disabled:opacity-60 disabled:cursor-not-allowed',
              'transition-all duration-300 mt-2'
            )}
          >
            {isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <p className="font-body text-xs text-[#9B8EA0] text-center">
          STANCY Beauty Glam - Admin Access Only
        </p>
      </div>
    </div>
  )
}