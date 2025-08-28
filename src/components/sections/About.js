"use client";
import { motion } from "framer-motion";
import { Code, Coffee, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PERSONAL_INFO } from "@/lib/constants";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from "@/lib/utils";
import Image from "next/image";

const stats = [
  { icon: Code, label: "Projects Completed", value: "50+" },
  { icon: Coffee, label: "Cups of Coffee", value: "1000+" },
  { icon: Users, label: "Happy Clients", value: "30+" },
  { icon: Award, label: "Years Experience", value: "5+" },
];

const technologies = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Python",
  "MongoDB",
  "PostgreSQL",
  "AWS",
  "Docker",
];

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/5 via-transparent to-purple-900/5" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating exceptional digital experiences through
            clean code and innovative solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Profile Image */}
          <motion.div {...fadeInLeft} className="relative">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-card rounded-2xl p-6 border glass-effect">
                <Image
                  src="https://images.unsplash.com/photo-1740906010826-11d5add5c6f8?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="About Profile"
                  width={500}
                  height={600}
                  className="rounded-xl object-cover w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl" />
                <div className="absolute bottom-6 left-6 text-white p-3">
                  <h3 className="text-2xl font-bold">{PERSONAL_INFO.name}</h3>
                  <p className="text-lg opacity-90">{PERSONAL_INFO.title}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div {...fadeInRight} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">My Journey</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over 5 years of experience in web development, I specialize
                in creating scalable applications that deliver exceptional user
                experiences. My expertise spans across frontend and backend
                technologies, with a passion for modern JavaScript frameworks
                and cloud architecture.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe in writing clean, maintainable code and staying
                up-to-date with the latest industry trends. When I&apos;m not
                coding, you can find me contributing to open-source projects or
                mentoring aspiring developers.
              </p>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Technologies I work with
              </h4>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge
                      variant="secondary"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {tech}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-semibold">Email:</span>
                <p className="text-muted-foreground">{PERSONAL_INFO.email}</p>
              </div>
              <div>
                <span className="font-semibold">Location:</span>
                <p className="text-muted-foreground">
                  {PERSONAL_INFO.location}
                </p>
              </div>
              <div>
                <span className="font-semibold">Phone:</span>
                <p className="text-muted-foreground">{PERSONAL_INFO.phone}</p>
              </div>
              <div>
                <span className="font-semibold">Availability:</span>
                <p className="text-green-500">Open for opportunities</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="text-center glass-effect border-muted/20 hover:border-primary/30 transition-all">
                <CardContent className="p-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4"
                  >
                    <stat.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h4 className="text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </h4>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
