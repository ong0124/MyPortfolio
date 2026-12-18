import { Button } from "@/app/components/ui/button";
import { GithubLogo, GmailLogo, LinkedInLogo } from "../icons";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";

const Navbar = () => {
  return (
    <nav className="fixed z-10 top-6 inset-x-4 h-14 bg-background border dark:border-slate-700/70 max-w-3xl mx-auto rounded-full">
      <div className="h-full flex items-center justify-between mx-auto px-3 " >
        
        <div className="pl-4 font-semibold hidden md:block">
          <p>LIM TZY ONG</p>          
        </div>
        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" />
        <div className="flex items-center gap-2 ">
          <Button
            variant="outline"
            className="rounded-full shadow-none"
            size="icon"
          >

          <a href="https://www.linkedin.com/in/tzy-ong-lim-8741a7284/" target="_blank" rel="noopener noreferrer">
          <LinkedInLogo className="h-5! w-5!" />
          </a>

          </Button>
          <Button
            variant="outline"
            className="rounded-full shadow-none"
            size="icon"
          >
            <a href="mailto:l.t.ong0124@gmail.com" aria-label="Email" rel="noopener noreferrer">
              <GmailLogo className="h-5! w-5!" />
            </a>
          </Button>

          <Button
            variant="outline"
            className="rounded-full shadow-none"
            size="icon"
          >
          <a href="https://github.com/ong0124" target="_blank" rel="noopener noreferrer">
            <GithubLogo className="h-5! w-5!" />
          </a>
          </Button>
        </div>
          {/* Mobile Menu */}
          <div className="md:hidden ">
            <NavigationSheet />
          </div>
      </div>
    </nav>
  );
};

export default Navbar;
