import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Download } from "lucide-react";
import { GithubLogo } from "../icons";
import CvImage from "./CvImage";
import Link from "next/link";

const About = () => {
  return (
    <section id="about" className="relative py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row-reverse gap-12">
          <CvImage className="hidden md:block" />

          {/* Content */}
          <div className="flex-1 md:text-left">
            <Badge variant="secondary" className="mb-4">
              About Me
            </Badge>
            <CvImage className="mt-3 mb-8 block md:hidden" />
            <h2 className="text-4xl font-bold mb-4 tracking-tight">
              Build. Deploy. Iterate.
            </h2>
            <p className="text-muted-foreground mb-6 text-justify">
              Full-Stack Software Engineer with 1.5+ years of experience independently 
              designing, building, and deploying a production booking platform end to end,including a LINE LIFF app and chatbot.. 
              Strong in Vue/Nuxt, TypeScript, Node.js and Python (FastAPI), 
              with hands-on experience in authentication, relational database design, 
              third-party API integration, and AWS deployment.
            </p>
            <div className="flex flex-wrap gap-4 justify-start">
              <Button className="rounded-full">
                <GithubLogo />
                View Github
              </Button>
              <Button variant="outline" className="rounded-full" asChild>
                <Link href="/LIM-TZY-ONG-CV.pdf" download="LIM-TZY-ONG-CV.pdf" prefetch={false}>
                  <Download />
                  Download CV
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default About;
