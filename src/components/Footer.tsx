import { personalInfo } from "@/lib/data";
import { ArrowUp, Github, Instagram, Linkedin } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";

const Footer = () => {
  const createdInYear = 2025;

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex justify-center mb-8">
          <AnimatedButton asChild size="icon" className="size-12 focus-visible:outline-white">
            <a href="#home" aria-label="Back to top">
              <ArrowUp size={20} />
            </a>
          </AnimatedButton>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">{personalInfo.name}</h2>
          <p className="text-gray-400">{personalInfo.title}</p>
        </div>

        <div className="flex justify-center space-x-6 mb-8">
          <AnimatedButton asChild size="icon" className="focus-visible:outline-white">
            <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={20} />
            </a>
          </AnimatedButton>
          <AnimatedButton asChild size="icon" className="focus-visible:outline-white">
            <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </AnimatedButton>
          <AnimatedButton asChild size="icon" className="focus-visible:outline-white">
            <a href={personalInfo.socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={20} />
            </a>
          </AnimatedButton>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            © {createdInYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="mt-2 text-sm">Designed and built with 🤍</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
