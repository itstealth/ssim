"use client";

const logo = "/logo-christmas-320.webp";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
const aicteapprovals = "/pdfs/footer/AICTE_Approval_1992_2026_All_Years.pdf";
// import { Input } from "@/components/ui/input";

export default function Footer() {
  const contactDetails = [
    {
      icon: MapPin,
      label: "Address",
      value: "NH 44, Kompally, Secunderabad, Telangana - 500100",
      href: "https://maps.google.com/?q=SSIM+NH+44+Kompally+Secunderabad+Telangana+500100",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9391114948",
      href: "tel:+919391114948",
    },
    {
      icon: Mail,
      label: "Email",
      value: "admissions@ssim.ac.in",
      href: "mailto:admissions@ssim.ac.in",
    },
  ];

  const footerSections = [
    {
      label: "Useful Links",
      items: [
        { name: "About Us", path: "/about/vision-mission" },
        {
          name: "Rankings & Accreditations",
          path: "/about/accreditations-rankings",
        },
        { name: "Events", path: "/students-life/life-at-ssim" },
        { name: "Media", path: "/students-life/news" },
        { name: "Blog", path: "/blog" },
        { name: "Contact Us", path: "/contact-us" },
        { name: "IQAC", path: "/iqac" },
        { name: "Careers", path: "/careers" },
        // {
        //   name: "AICTE Feedback",
        //   path: "https://www.aicte-india.org/feedback/",
        // },
        { name: "AICTE Approvals", path: aicteapprovals },
      ],
    },
    {
      label: "Programs Offered",
      items: [
        { name: "PGDM", path: "/programs/pgdm-triple-specialisation" },
        { name: "PGDM - BIFS", path: "/programs/pgdm-bifs" },
        { name: "PGDM - BA", path: "/programs/pgdm-ba" },
        { name: "FPM", path: "/programs/fpm" },
        { name: "EFPM", path: "/programs/efpm" },
      ],
    },
    {
      label: "Committees & Policies",
      items: [
        {
          name: "Grievance Redressal Mechanism",
          path: "/grievance-redressal-mechanism",
        },
        { name: "Internal Complaints Committee", path: "/internal-complaints" },
        { name: "Employee Handbook", path: "/pdfs/footer/Employee_Hand_Book.pdf", external: true },
        { name: "Student Handbook", path: "/pdfs/footer/Student_Hand_Book_Batch_2025_27.pdf", external: true },
        { name: "HR & Faculty Development Policies", path: "/pdfs/footer/hr&facultyDevelopmentPolicies.pdf", external: true },
        {
          name: "Faculty Initiatives on Teaching & Learning",
          path: "/faculty-initiatives",
        },
      ],
    },
    {
      label: "S. P. Sampathy’s Siva Sivani Educational Society",
      items: [
        { name: "Siva Sivani Institute of Management", path: "/" },
        { name: "Siva Sivani Degree College", path: "https://ssdc.ac.in" },
        {
          name: "Siva Sivani Degree College Hyderabad",
          path: "https://ssdchyderabad.in",
        },
        { name: "Siva Sivani Junior College", path: "https://ssjc.ac.in" },
        {
          name: "Siva Sivani High School",
          path: "https://www.spsschool.ac.in",
        },
      ],
    },
  ];

  return (
    <footer className="relative bg-gradient-to-r from-purple-200 via-purple-50 to-purple-200 pt-10 md:pt-16 pb-10 px-4 md:px-6 lg:px-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, black 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
          {/* Logo and Social Section */}
          <div className="lg:col-span-3 space-y-8">
            <div className="space-y-2">
              <a href="/" className="flex items-center gap-3 group">
                <img
                  src={logo || "/placeholder.svg"}
                  alt="SSIM Logo"
                  className="h-[88px] cursor-pointer w-auto transition-transform group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <div className="flex gap-3">
                {[
                  {
                    icon: Facebook,
                    bgColor: "bg-purple-600",
                    label: "Facebook",
                    href: "https://www.facebook.com/SivaSivaniInstituteofManagementHyderabad/",
                  },
                  {
                    icon: Instagram,
                    bgColor: "bg-pink-600",
                    label: "Instagram",
                    href: "https://www.instagram.com/ssim_b_school/?hl=en",
                  },
                  {
                    icon: Twitter,
                    bgColor: "bg-sky-500",
                    label: "Twitter",
                    href: "https://x.com/SSIMHyderabad",
                  },
                  {
                    icon: Linkedin,
                    bgColor: "bg-purple-700",
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/company/ssim-siva-sivani-institute-of-management/",
                  },
                  {
                    icon: Youtube,
                    bgColor: "bg-red-600",
                    label: "YouTube",
                    href: "https://www.youtube.com/@sivasivaniinstituteofmanag3545",
                  },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-110 text-white ${social.bgColor} hover:opacity-90`}
                    >
                      <social.icon className="h-5 w-5" />
                    </span>
                  </a>
                ))}
              </div>
              <div className="space-y-4 pt-4">
                {contactDetails.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "Address" ? "_blank" : undefined}
                    rel={
                      item.label === "Address"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-start gap-3 text-sm text-navy transition-colors hover:text-primary"
                  >
                    <span className="mt-0.5 rounded-full bg-white/80 p-2 shadow-sm ring-1 ring-purple-100">
                      <item.icon className="h-4 w-4 text-brandPurple" />
                    </span>
                    <span className="leading-6">{item.value}</span>
                  </a>
                ))}
              </div>
            </div>
            {/* <div className="space-y-3">
              <p className="text-sm text-black font-medium mb-3">
                24/7 Women Helpline Number
              </p>
              <a href="tel:+919133305062">
                <Button className="gap-2 bg-brandPurple text-white rounded-full hover:bg-brandPurple/80 hover:text-primary-foreground transition-colors">
                  <Phone className="h-4 w-4" />
                  91333 05062
                </Button>
              </a>
            </div> */}
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-4 gap-8">
            {footerSections.map((section) => (
              <div key={section.label} className="space-y-6">
                <h3 className="text-lg font-semibold text-brandPurple tracking-wide">
                  {section.label}
                </h3>
                <ul className="space-y-3 text-base">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      {item.path.startsWith("https:") ||
                        item.external ||
                        item.path === aicteapprovals ? (
                        <a
                          href={item.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-navy hover:text-primary transition-colors duration-200"
                        >
                          {item.name}
                        </a>
                      ) : (
                        <a
                          href={item.path}
                          className="group inline-flex items-center gap-1 text-navy hover:text-primary transition-colors duration-200"
                        >
                          {item.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        {/* <div className="mt-12 p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-purple-100 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <h3 className="text-xl font-semibold text-brandPurple mb-2">Stay Updated with SSIM</h3>
              <p className="text-navy/80">
              Stay updated with our latest news and events
              </p>
            </div>
            <div className="lg:col-span-4">
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 border-purple-200 focus:border-mainBlue focus:ring-mainBlue"
                  required
                />
                <Button type="submit" className="bg-brandPurple hover:bg-brandPurple/90 text-white font-medium">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div> */}

        <hr className="my-12 h-px border-0 bg-navy" />

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-base text-muted-foreground">
          <p className="text-brandPurple">
            Copyright © SSIM {new Date().getFullYear()}
          </p>
          <span className="hidden sm:block text-brandPurple">|</span>
          <p className="text-brandPurple">
            Designed & Developed By{" "}
            <a
              href="https://www.stealthdigital.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors font-medium"
            >
              Stealth Digital
            </a>
          </p>
          {/* <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="hover:text-primary text-brandPurple transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="hover:text-primary text-brandPurple transition-colors"
            >
              Terms of Service
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
