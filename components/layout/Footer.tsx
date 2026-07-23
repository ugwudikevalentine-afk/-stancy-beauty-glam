import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-[#FAF6F1] pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

          {/* Brand Column */}
          <div className="flex flex-col gap-5">
            {/* White Logo */}
            <div className="relative w-36 h-14">
              <Image
                src="/logo-white.svg"
                alt="STANCY's Beauty Glam"
                fill
                className="object-contain object-left"
              />
            </div>

            <p className="font-body text-sm text-[#9B8EA0] leading-relaxed max-w-xs">
              Your Glow. Your Story.
              <br />
              Look good. Smell good. Feel unstoppable.
            </p>

            {/* Social Links */}
            <div className="flex flex-col gap-2">
              <a
                href="https://tiktok.com/@StancyBeautyGlam"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-xs text-[#C9A84C] hover:text-[#FAF6F1] transition-colors"
              >
                ↗ TikTok: @StancyBeautyGlam
              </a>
              <a
                href="https://tiktok.com/@StancyNutriBlend"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-xs text-[#C9A84C] hover:text-[#FAF6F1] transition-colors"
              >
                ↗ TikTok: @StancyNutriBlend
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="font-body text-xs tracking-widest uppercase text-[#C9A84C]">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Collections', href: '/#collections' },
                { label: 'The Aura Journal', href: '/#journal' },
                { label: 'Our Story', href: '/our-story' },
                { label: 'Gift Concierge', href: '/#gift-concierge' },
                { label: 'Find Us', href: '/#find-us' },
                { label: 'Contact', href: '/#contact' },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-body text-sm text-[#9B8EA0] hover:text-[#C9A84C] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="font-body text-xs tracking-widest uppercase text-[#C9A84C]">
              Get In Touch
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/2348089897348"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-[#9B8EA0] hover:text-[#C9A84C] transition-colors"
              >
                WhatsApp: 08089897348
              </a>
              <a
                href="https://wa.me/2349054573906"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-[#9B8EA0] hover:text-[#C9A84C] transition-colors"
              >
                WhatsApp: 09054573906
              </a>
              <a
                href="mailto:Okeaguconstance89@gmail.com"
                className="font-body text-sm text-[#9B8EA0] hover:text-[#C9A84C] transition-colors"
              >
                Okeaguconstance89@gmail.com
              </a>
              <p className="font-body text-sm text-[#9B8EA0]">
                Futo / Umuchima · Available Daily
              </p>
              <p className="font-body text-xs text-[#9B8EA0]/60">
                Closed Sundays
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#3D3D3D] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#9B8EA0]/60">
            © {new Date().getFullYear()} STANCY&apos;s Beauty Glam · All Rights Reserved
          </p>
          <p className="font-body text-xs text-[#9B8EA0]/40">
            Built with ✦ for beauty lovers everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}