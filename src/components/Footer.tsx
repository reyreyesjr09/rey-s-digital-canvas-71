import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-border">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="font-display text-xl font-bold text-foreground hover:text-primary transition-colors"
          >
            Rey Reyes Jr
          </button>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm order-3 md:order-2">
            © 2026 Reynaldo Jr. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-4 order-2 md:order-3">
            <a
              href="https://www.linkedin.com/in/reynaldo-reyes-745a7a14a/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="mailto:reyreyesjr09@gmail.com"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
