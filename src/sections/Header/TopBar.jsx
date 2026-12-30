/* eslint-disable react/no-unknown-property */
import { Instagram, Facebook, Youtube, Twitter, Linkedin } from "lucide-react";

const TopBar = () => {
  const socialIcons = [
    {
      icon: <Instagram className="w-4 h-4" />,
      url: "https://www.instagram.com/ssim_b_school/?hl=en",
      label: "SSIM on Instagram",
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      url: "https://www.linkedin.com/company/ssim-siva-sivani-institute-of-management/",
      label: "SSIM on LinkedIn",
    },
    {
      icon: <Youtube className="w-4 h-4" />,
      url: "https://www.youtube.com/@sivasivaniinstituteofmanag3545",
      label: "SSIM on YouTube",
    },
    {
      icon: <Facebook className="w-4 h-4" />,
      url: "https://www.facebook.com/SivaSivaniInstituteofManagementHyderabad/",
      label: "SSIM on Facebook",
    },
    {
      icon: <Twitter className="w-4 h-4" />,
      url: "https://x.com/SSIMHyderabad",
      label: "SSIM on X (Twitter)",
    },
  ];

  return (
    <div
      className="hidden px-5 sm:px-8 py-3 md:block bg-gradient-to-r from-purple-950 via-purple-900 to-[#2E1065] border-b border-white/10"
    >
      <div className="flex flex-wrap items-center justify-between mx-auto text-sm">
        <div className="flex items-center gap-4">
          <span className="text-white/85">
            Follow us
          </span>
          <div className="flex gap-3">
            {socialIcons.map((item, index) => (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="rounded-full p-2 transition-all duration-300 ease-in-out hover:rotate-12 hover:scale-110 text-white bg-white/10 hover:bg-white/15 border border-white/15"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
        <div
          className="justify-center items-center p-3 gap-2 rounded-full shadow-sm flex max-w-lg text-white bg-white/10 border border-white/15 backdrop-blur-md"
        >
          <div
            className="h-2 w-2 rounded-full animate-ping bg-purple-300"
          />
          <marquee
            className="font-bold text-xs"
            behavior="scroll"
            direction="left"
          >
            Admissions Open for the academic year 2027-2029. Apply Now!
          </marquee>
        </div>
        <div
          className="flex flex-wrap items-center gap-6 text-white"
        >

          <a
            href="https://apply.ssim.ac.in/?utm_source=stealthdigital&utm_medium=website&utm_campaign=pgdm_2027"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md px-4 py-2 font-medium transition-colors text-xs text-white bg-white/10 hover:bg-white/15 border border-white/15"
          >
            Apply for PGDM
          </a>
          <a
            href="https://apply.ssim.ac.in/fellowship-program-application-form"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md px-4 py-2 font-medium transition-colors text-xs text-white bg-white/10 hover:bg-white/15 border border-white/15"
          >
            Apply for FPM
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
