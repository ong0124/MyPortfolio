import AnimatedGridPattern from "@/app/components/ui/animated-grid-pattern";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import { CircleArrowDown, Zap } from "lucide-react";
import Link from "next/link";
import ProfileImage from "./avatar";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 pt-6 overflow-hidden">
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.1}
        duration={3}
        className={cn(
          "mask-[radial-gradient(500px_circle_at_center,white,transparent)]",
          "inset-x-0 h-full skew-y-12"
        )}
      />
      <div className="relative z-1 text-center max-w-3xl">
        <ProfileImage className="mt-3 mb-8 mx-auto" />
        <Badge className="rounded-full border-none">
          <Zap className="fill-current" />
          Fullstack Developer
        </Badge>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-1.2! tracking-tight">
          Turning Complex Problems into Simple Products
        </h1>
        <p className="mt-6 text-[17px] md:text-lg">
          Hey there! I&apos;m LIM TZY ONG, a Full Stack Developer who 
          enjoys untangling messy requirements and shipping clean, 
          maintainable solutions, from the database to the user interface.
        </p>
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button size="lg" className="rounded-full text-base" asChild>
            <Link href="#about">
              See What I Do <CircleArrowDown className="ml-2 h-5.5! w-5.5!" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
