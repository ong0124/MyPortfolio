import { Separator } from "@/app/components/ui/separator";
import Link from "next/link";
import { GithubLogo, LinkedInLogo, GmailLogo } from "../icons";

const Footer = () => {
  return (
    <footer className="mt-20">
      <div className="max-w-3xl mx-auto">
        <div className="py-8 flex flex-col justify-start items-center">

        </div>
        <Separator />
        <div className="py-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
          {/* Copyright */}
          <span className="text-muted-foreground">
            &copy; 2026 LIM TZY ONG . All rights reserved.
          </span>

          <div className="flex items-center gap-5 text-muted-foreground">
            <a href="https://github.com/ong0124" aria-label="Email"
            className="text-muted-foreground transition-all duration-200 hover:scale-110 hover:text-foreground"
            >
              <GithubLogo className="h-5 w-5" />
            </a>

            <a href="mailto:l.t.ong0124@gmail.com" target="_blank"
            className="text-muted-foreground transition-all duration-200 hover:scale-110 hover:text-[#EA4335]"
            >
              <GmailLogo className="h-5 w-5" />
            </a>

            <a href="https://www.linkedin.com/in/tzy-ong-lim-8741a7284/" target="_blank"
            className="text-muted-foreground transition-all duration-200 hover:scale-110 hover:text-[#0A66C2]"
            >
              <LinkedInLogo className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
