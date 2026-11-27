'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  Shield,
  ArrowRight,
  User,
  LogOut,
  LogIn,
  SlidersHorizontal,
  ChevronDown,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';

export default function CustomerHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.success && data.user) {
          setUser(data.user);
        }
      })
      .catch(() => {});
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/login');
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const navLinks = [
    { label: 'Overview', href: '/' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Statutory Stages', href: '/#compliance-stages' },
    { label: 'Assessments', href: '/portal/assessments' },
    { label: 'Legal Framework', href: '/documents', title: 'Statutory Legal Framework & DPB Guidance' },
    { label: 'Workspace', href: '/portal' },
  ];

  const isStaffOrAdmin = user && ['admin', 'platform_administrator', 'assessment_reviewer'].includes(user.role);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group py-1">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#eaf2ed] to-[#dbeef0]/70 border border-[#cbe1d2] text-[#244837] flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:shadow-sm transition-all duration-200">
              <Shield className="w-4.5 h-4.5 text-[#244837] transition-transform duration-200 group-hover:rotate-3" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="font-bold text-stone-900 text-[15px] tracking-tight leading-none">
                  DPDP Vault
                </span>
                <span className="text-[10px] font-semibold tracking-wide text-[#244837] bg-[#eaf2ed] px-2 py-0.5 rounded-full border border-[#cce1d2]">
                  Privacy Audit
                </span>
              </div>
              <span className="text-[11px] text-stone-500 font-normal leading-none mt-1 hidden xl:block">
                Digital Personal Data Protection Act, 2023
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {navLinks.map((item) => {
              const isExact = pathname === item.href;
              const isSubRoute = item.href !== '/' && !item.href.includes('#') && pathname.startsWith(item.href);
              const active = isExact || isSubRoute;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  title={item.title || item.label}
                  className={`px-2.5 py-1.5 xl:px-3 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                    active
                      ? 'text-[#1b3d2b] font-semibold bg-[#e8f2ec] border border-[#cbe1d3] shadow-2xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/80'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User Controls & Primary Action */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {user ? (
              <div className="flex items-center gap-2">
                <div className="px-2.5 py-1 rounded-lg bg-stone-100/80 border border-stone-200 text-xs text-stone-700 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-stone-500" />
                  <span className="font-semibold">{user.name}</span>
                </div>

                {isStaffOrAdmin && (
                  <Link
                    href="/admin"
                    className="text-xs text-stone-500 hover:text-stone-800 px-2 py-1 rounded-lg hover:bg-stone-100 flex items-center gap-1 transition-colors"
                    title="Switch to Internal Admin Operations Console"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#244837]" />
                    <span className="hidden xl:inline">Admin View</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <Link
                  href="/login"
                  className="px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100/80 rounded-lg transition-colors whitespace-nowrap"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100/80 rounded-lg transition-colors whitespace-nowrap"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Subtle Divider */}
            <div className="h-4 w-px bg-stone-200 hidden lg:block mx-0.5" />

            {/* Primary Customer CTA */}
            <Link
              href="/portal/onboarding"
              id="header-start-assessment-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#1e392a] hover:bg-[#162a1f] text-white shadow-xs hover:shadow transition-all group/cta whitespace-nowrap"
            >
              <span>Start Assessment</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-stone-200/90 space-y-2 bg-white/95">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-stone-200/90 flex flex-col gap-2">
              <Link
                href="/portal/onboarding"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center px-4 py-2 rounded-xl text-xs font-semibold bg-[#1e392a] text-white shadow-xs"
              >
                Start Website Assessment
              </Link>
              {isStaffOrAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center px-4 py-1.5 rounded-lg text-xs text-stone-600 bg-stone-100"
                >
                  Admin Operations Console
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
