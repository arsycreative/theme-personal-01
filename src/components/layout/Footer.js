"use client";
import { motion } from "framer-motion";
import {
  ArrowUp,
  Heart,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PERSONAL_INFO } from "@/lib/constants";
import { fadeInUp } from "@/lib/utils";

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: "Email" },
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "API Development",
  "Database Design",
  "Cloud Solutions",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-border relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(120,119,198,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(255,105,180,0.1),transparent)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <motion.div {...fadeInUp} className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand & Description */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div whileHover={{ scale: 1.05 }} className="inline-block">
                <h3 className="text-3xl font-bold gradient-text">
                  {PERSONAL_INFO.name}
                </h3>
              </motion.div>

              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                Passionate full-stack developer creating innovative digital
                solutions. Specialized in modern web technologies and
                user-centered design.
              </p>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <Mail className="w-5 h-5 text-primary" />
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="hover:text-primary transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary" />
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="hover:text-primary transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-muted/50 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-muted-foreground hover:text-primary transition-all inline-block"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <motion.span
                      whileHover={{ x: 5 }}
                      className="text-muted-foreground hover:text-primary transition-all inline-block cursor-default"
                    >
                      {service}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <motion.div
          {...fadeInUp}
          className="py-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div className="flex items-center space-x-2 text-muted-foreground">
            <span>&copy; 2024 {PERSONAL_INFO.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-2 text-muted-foreground">
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            </motion.div>
            <span>and lots of</span>
            <span className="font-medium text-primary">☕</span>
          </div>

          {/* Scroll to Top Button */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="rounded-full"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Additional Info */}
        <motion.div {...fadeInUp} className="pb-8 text-center">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 text-sm text-muted-foreground">
            <span>Privacy Policy</span>
            <span className="hidden md:inline">•</span>
            <span>Terms of Service</span>
            <span className="hidden md:inline">•</span>
            <span>Cookie Policy</span>
            <span className="hidden md:inline">•</span>
            <span>Sitemap</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Background Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-10"
      />

      <motion.div
        animate={{
          y: [0, 15, 0],
          opacity: [0.05, 0.2, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-20 left-20 w-60 h-60 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-5"
      />
    </footer>
  );
}
