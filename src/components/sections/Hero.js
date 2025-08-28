"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PERSONAL_INFO } from "@/lib/constants";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/utils";
import Image from "next/image";

export default function Hero() {
  // generate particles only on client to avoid hydration mismatch
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 20 }, (_, i) => {
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const size = Math.random() * 6 + 2; // px
      const duration = Math.random() * 8 + 5; // s
      const delay = Math.random() * 8; // s
      const amplitude = Math.random() * 14 + 4; // px vertical float amplitude
      return {
        id: `particle-${i}`,
        left: `${left}%`,
        top: `${top}%`,
        size: `${size}px`,
        duration,
        delay,
        amplitude,
      };
    });
    setParticles(generated);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-background to-pink-900/20" />
      <div className="particle-bg absolute inset-0 pointer-events-none">
        {/* render particles only on client (particles empty on SSR) */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white/20"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            initial={{ y: 0, opacity: 0.85 }}
            animate={{ y: [0, -p.amplitude, 0] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div {...fadeInLeft} className="space-y-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <Badge variant="outline" className="mb-4">
                <MapPin className="w-3 h-3 mr-1" />
                {PERSONAL_INFO.location}
              </Badge>
            </motion.div>

            <motion.h1
              {...fadeInUp}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold leading-tight"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text block">{PERSONAL_INFO.name}</span>
            </motion.h1>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <h2 className="text-2xl lg:text-3xl text-muted-foreground">
                {PERSONAL_INFO.title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                {PERSONAL_INFO.description}
              </p>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button asChild size="lg" className="group">
                <a href={`mailto:${PERSONAL_INFO.email}`}>
                  Get In Touch
                  <Mail className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#projects">View Projects</a>
              </Button>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.6 }}
              className="flex space-x-6"
            >
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Mail, href: `mailto:${PERSONAL_INFO.email}` },
              ].map(({ icon: Icon, href }) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div {...fadeInRight} className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-3xl opacity-20 pointer-events-none"
            />
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative z-10 floating-animation"
            >
              <div className="w-96 h-95 rounded-full overflow-hidden border-4 border-background shadow-2xl mx-auto">
                <Image
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  width={520}
                  height={520}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center space-y-2 text-muted-foreground"
          >
            <span className="text-sm">Scroll Down</span>
            <ArrowDown className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
