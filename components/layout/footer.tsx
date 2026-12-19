import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { CopyPhone } from "@/components/ui/copy-phone";

export function Footer() {
  const contactEmails = [
    "info@onp-bd.com",
    "kolpoporishor@gmail.com",
    "kolpokowsol@gmail.com",
    "inexmgt.bd@gmail.com",
  ];

  return (
    <footer className="bg-foreground text-background relative overflow-hidden">

      <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-heading font-bold uppercase tracking-tighter text-background/[0.02] whitespace-nowrap"
          style={{ fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 1 }}
          aria-hidden="true"
        >
          Omar&amp;Partners
        </span>
      </div>

      {/* ── Main Footer Content ── */}
      <div className="relative z-10 container mx-auto px-6 md:px-14 pt-32 pb-16">

        {/* Top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 pb-20 border-b border-background/10">

          {/* Column 1: Brand */}
          <div className="sm:col-span-2 md:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex flex-col gap-5 items-start group">
              <Image
                src="/onp.svg"
                alt="ONP"
                width={112}
                height={112}
                className="w-24 h-24 md:w-28 md:h-28 object-contain shrink-0"
              />
              <span className="font-heading text-2xl font-bold tracking-tighter uppercase text-background">
                Omar &amp; Partners
              </span>
            </Link>
            <p className="text-sm text-background leading-relaxed max-w-xs font-normal text-justify">
              {siteConfig.description}
            </p>
          </div>

          {/* Column 2: Navigate */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-background">Navigate</h4>
            <nav className="flex flex-col gap-4">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Teams", href: "/teams" },
                { label: "Articles", href: "/articles" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
                { label: "Brand Assets", href: "/brands" },
              ].map((item) => (
                <Link key={item.href} href={item.href}
                  className="text-sm text-background hover:text-primary transition-colors uppercase tracking-wide font-medium">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Legal */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-background">Legal</h4>
            <nav className="flex flex-col gap-4">
              <Link href="/legal/privacy-policy" className="text-sm text-background hover:text-primary transition-colors uppercase tracking-wide font-medium">
                Privacy
              </Link>
              <Link href="/legal/terms-and-conditions" className="text-sm text-background hover:text-primary transition-colors uppercase tracking-wide font-medium">
                Terms
              </Link>
              <Link href="/legal/cookie-policy" className="text-sm text-background hover:text-primary transition-colors uppercase tracking-wide font-medium">
                Cookies
              </Link>
              <Link href="/admin/login" className="text-sm text-background hover:text-primary transition-colors uppercase tracking-wide font-medium">
                Admin
              </Link>
            </nav>
          </div>

          {/* Column 4: Office (Address, Phone & Emails) */}
          <div className="sm:col-span-2 md:col-span-4 flex flex-col gap-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-background">Office</h4>
            <div className="flex flex-col gap-5 text-sm font-normal leading-relaxed">
              <div>
                <p className="font-medium text-background uppercase tracking-widest text-xs mb-1.5">Office Address</p>
                <p className="text-sm font-light text-background leading-relaxed">
                  13/A SS Khaled Road (L-4, B-1),<br />
                  Kazir Dewri, Chattogram- 4000, Bangladesh
                </p>
              </div>

              <CopyPhone phone="+8801711828646" />

              <div>
                <p className="font-medium text-background uppercase tracking-widest text-xs mb-1.5">Email</p>
                <div className="flex flex-col gap-1.5">
                  {contactEmails.map((email) => (
                    <a
                      key={email}
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block w-fit text-sm font-mono text-background hover:text-primary hover:underline underline-offset-4 transition-colors"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-background uppercase tracking-widest font-medium">
            &copy; {new Date().getFullYear()} {" "} | Omar &amp; Partners | All rights reserved.
          </p>
          <p className="text-xs text-background uppercase tracking-widest font-medium">
            Made by{" "}
            <a
              href="https://trefoilix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline underline-offset-4 transition-colors"
            >
              Trefoilix Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
