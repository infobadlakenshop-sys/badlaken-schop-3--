'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { MiniCart } from '@/components/cart/mini-cart'
import { supabase } from '@/lib/supabase'

const navigation = [
  { name: 'Collectie', href: '/shop' },
  { name: 'Over ons', href: '/over-ons' },
  { name: 'Contact', href: '/contact' }
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const { state, toggleCart, getTotalItems } = useCart()

  useEffect(() => {
    checkAdminStatus()

    const { data: authListener } = supabase.auth.onAuthStateChange(() => {
      checkAdminStatus()
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const checkAdminStatus = async () => {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setIsAdmin(false)
      return
    }

    const { data: roleData } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .maybeSingle()

    setIsAdmin(roleData?.role === 'admin')
  }

  return (
    <>
      {/* Minimal USP Bar */}
      <div className="bg-muted py-2 text-center text-xs tracking-wide" style={{ color: 'rgb(139 116 102)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hidden md:flex justify-center items-center space-x-8">
            <span>Gratis verzending vanaf €100</span>
            <span style={{ color: 'rgb(139 116 102)', opacity: 0.3 }}>|</span>
            <span>Gemaakt in Portugal</span>
            <span style={{ color: 'rgb(139 116 102)', opacity: 0.3 }}>|</span>
            <span>14 dagen retour</span>
          </div>
          
          {/* Mobile version */}
          <div className="md:hidden">
            <span>Gratis verzending vanaf €100 • Gemaakt in Portugal</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-border">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-light text-primary tracking-tight">
                BADLAKENSHOP
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-12">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-normal text-primary hover:text-primary/80 transition-colors tracking-wide uppercase"
                  style={{ letterSpacing: '0.05em' }}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-6">
              {/* Search - Desktop */}
              <Button variant="ghost" size="sm" className="hidden md:flex p-2">
                <Search className="h-4 w-4" />
              </Button>

              {/* Admin Menu */}
              {isAdmin && (
                <Link href="/admin/dashboard">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden md:flex items-center space-x-2 p-2"
                  >
                    <User className="h-4 w-4" />
                  </Button>
                </Link>
              )}

              {/* Cart */}
              <Link href="/cart">
                <Button
                  variant="ghost"
                  size="sm"
                  className="relative p-2 hover:bg-primary/10 transition-colors cart-icon"
                >
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium min-w-[20px] shadow-lg">
                      {getTotalItems()}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t bg-white">
              <div className="px-2 pt-4 pb-6 space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-sm font-normal text-primary hover:text-primary/80 transition-colors tracking-wide uppercase"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/cart"
                  className="flex items-center px-3 py-2 text-sm font-normal text-primary hover:text-primary/80 transition-colors tracking-wide uppercase"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ letterSpacing: '0.05em' }}
                >
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Winkelwagen ({getTotalItems()})
                </Link>
                <div className="px-3 py-2">
                  <Button variant="ghost" size="sm" className="w-full justify-start p-2">
                    <Search className="h-4 w-4 mr-2" />
                    Zoeken
                  </Button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Mini Cart */}
      <MiniCart />
    </>
  )
}