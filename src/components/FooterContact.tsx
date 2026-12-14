import { LocaleContent } from "../data/content";

interface FooterContactProps {
  copy: LocaleContent["footer"];
}

export function FooterContact({ copy }: FooterContactProps) {
  return (
    <footer
      id="contact"
      className="border-t border-[#F4F1EA]/12 bg-[#323B26]"
    >
      <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="space-y-2 max-w-md">
          <h2 className="font-display text-3xl font-normal text-[#F4F1EA]">
            {copy.heading}
          </h2>
          <p className="text-sm text-[#F4F1EA]/72">{copy.subheading}</p>
          <p className="text-xs text-[#E5DEC9]/75 pt-2">{copy.languagesSpoken}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <div className="space-y-1">
            <p className="text-xs text-[#F4F1EA]/55">{copy.emailLabel}</p>
            <a
              href="mailto:lambert.alois.2004@gmail.com"
              className="text-[#F4F1EA] hover:text-[#E5DEC9] hover:underline underline-offset-4 break-all"
            >
              lambert.alois.2004@gmail.com
            </a>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-[#F4F1EA]/55">{copy.phoneLabel}</p>
            <a
              href="tel:+33748272967"
              className="text-[#F4F1EA] hover:text-[#E5DEC9] hover:underline underline-offset-4 tabular-nums whitespace-nowrap"
            >
              07 48 27 29 67
            </a>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-[#F4F1EA]/55">{copy.linkedinLabel}</p>
            <a
              href="https://www.linkedin.com/in/alo%C3%AFs-lambert"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4F1EA] hover:text-[#E5DEC9] hover:underline underline-offset-4 whitespace-nowrap"
            >
              in/aloïs-lambert
            </a>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-[#F4F1EA]/55">{copy.cvLabel}</p>
            <a
              href="/assets/aistudio/Profile_8cc451ef.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4F1EA] hover:text-[#E5DEC9] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Profile PDF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
