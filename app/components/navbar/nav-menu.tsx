import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/app/components/ui/navigation-menu";

import { cn } from "@/app/lib/utils";

import { NavigationMenuProps } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { Badge } from "../ui/badge";


export const NavMenu = ({ className, ...props }: NavigationMenuProps) => (
  <NavigationMenu
    className={cn("data-[orientation=vertical]:items-start", className)}
    {...props}
  >
    <NavigationMenuList className="gap-1 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start">
    <div className="pb-6 flex md:hidden  ">
      <p className="font-semibold text-lg pr-2">
        LIM TZY ONG
      </p>
      <Badge variant="secondary" className="mb-4">
        Portfolio
      </Badge>
    </div>
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
          <Link href="#about">About</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
          <Link href="#experience">Experience</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
          <Link href="#projects">Projects</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild
        className="focus:bg-transparent focus:text-foreground">
          <Link href="/LIM-TZY-ONG-CV.pdf" download="LIM-TZY-ONG-CV.pdf">
            Download CV
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);
