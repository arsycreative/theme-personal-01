"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Github, Eye, Star, GitFork, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PROJECTS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/utils";
import Image from "next/image";
import { VisuallyHidden } from "@radix-ui/themes";

const extendedProjects = [
  ...PROJECTS,
  {
    title: "Real-time Chat Application",
    description:
      "WebSocket-based chat app with rooms, file sharing, and real-time notifications",
    image:
      "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&h=400&fit=crop",
    tags: ["Socket.io", "React", "Node.js", "MongoDB"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
    stars: 234,
    forks: 45,
    category: "Web App",
  },
  {
    title: "AI-Powered Analytics Dashboard",
    description:
      "Machine learning dashboard with predictive analytics and data visualization",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tags: ["Python", "TensorFlow", "React", "D3.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    featured: true,
    stars: 189,
    forks: 32,
    category: "Data Science",
  },
  {
    title: "Mobile Banking App",
    description: "Secure mobile banking solution with biometric authentication",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    tags: ["React Native", "Node.js", "PostgreSQL", "JWT"],
    github: "https://github.com",
    demo: "https://demo.com",
    stars: 156,
    forks: 28,
    category: "Mobile",
  },
  {
    title: "Blockchain Voting System",
    description: "Decentralized voting platform built on Ethereum blockchain",
    image:
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=400&fit=crop",
    tags: ["Solidity", "Web3.js", "React", "Ethereum"],
    github: "https://github.com",
    demo: "https://demo.com",
    stars: 98,
    forks: 19,
    category: "Blockchain",
  },
  {
    title: "Cloud Infrastructure Monitor",
    description:
      "Real-time monitoring and alerting system for cloud infrastructure",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    tags: ["Docker", "Kubernetes", "Grafana", "Prometheus"],
    github: "https://github.com",
    demo: "https://demo.com",
    stars: 145,
    forks: 23,
    category: "DevOps",
  },
  {
    title: "AR Shopping Experience",
    description: "Augmented reality app for virtual product try-ons",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    tags: ["AR.js", "Three.js", "React", "WebRTC"],
    github: "https://github.com",
    demo: "https://demo.com",
    stars: 87,
    forks: 15,
    category: "AR/VR",
  },
];

const categories = [
  "All",
  "Web App",
  "Mobile",
  "Data Science",
  "Blockchain",
  "DevOps",
  "AR/VR",
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? extendedProjects
      : extendedProjects.filter(
          (project) => project.category === selectedCategory
        );

  const featuredProjects = extendedProjects.filter(
    (project) => project.featured
  );

  return (
    <section
      id="projects"
      className="py-20 bg-muted/20 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,105,180,0.2),transparent)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my latest work, featuring innovative solutions and
            cutting-edge technologies
          </p>
        </motion.div>

        {/* Featured Projects Carousel */}
        <motion.div {...fadeInUp} className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">
            🌟 Highlighted Work
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                className="group"
              >
                <Card className="overflow-hidden glass-effect border-muted/20 hover:border-primary/30 transition-all h-full">
                  <div className="relative h-64 overflow-hidden">
                    <motion.div
                      className="w-full h-full"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                        Featured
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <Badge
                        variant="secondary"
                        className="flex items-center space-x-1"
                      >
                        <Star className="w-3 h-3" />
                        <span>{project.stars}</span>
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="flex items-center space-x-1"
                      >
                        <GitFork className="w-3 h-3" />
                        <span>{project.forks}</span>
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-xl font-bold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-white/90 text-sm line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1"
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1"
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            onClick={() => setSelectedProject(project)}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          {/* 🔥 Tambahkan Title agar tidak error */}
                          <VisuallyHidden>
                            <DialogTitle>{project.title}</DialogTitle>
                          </VisuallyHidden>

                          <ProjectModal project={project} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          {...fadeInUp}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="transition-all"
              onClick={() => setSelectedCategory(category)}
            >
              <Filter className="w-4 h-4 mr-2" />
              {category}
            </Button>
          ))}
        </motion.div>

        {/* All Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group"
            >
              <Card className="overflow-hidden glass-effect border-muted/20 hover:border-primary/30 transition-all h-full">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover w-full h-full transform-gpu will-change-transform transition-transform duration-350 ease-out group-hover:scale-105"
                      style={{
                        objectPosition: "center top",
                        backfaceVisibility: "hidden",
                      }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                  {project.stars && (
                    <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge
                        variant="secondary"
                        className="flex items-center space-x-1"
                      >
                        <Star className="w-3 h-3" />
                        <span>{project.stars}</span>
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Eye className="w-4 h-4" />
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Projects Summary */}
        <motion.div {...fadeInUp} className="mt-20 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">
                {extendedProjects.length}+
              </h4>
              <p className="text-muted-foreground">Projects Built</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">6</h4>
              <p className="text-muted-foreground">Technology Stacks</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">1000+</h4>
              <p className="text-muted-foreground">GitHub Stars</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Project Modal Component
function ProjectModal({ project }) {
  return (
    <div className="space-y-6">
      <div className="relative h-64 rounded-lg overflow-hidden">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.035 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "center" }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover w-full h-full transform-gpu will-change-transform"
            style={{
              objectPosition: "center top",
              backfaceVisibility: "hidden",
            }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-2xl font-bold">{project.title}</h3>
          <Badge className="mt-2">{project.category}</Badge>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        <div className="space-y-2">
          <h4 className="font-semibold">Technologies Used:</h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {project.stars && (
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-500" />
              <span>{project.stars} stars</span>
            </div>
            <div className="flex items-center space-x-2">
              <GitFork className="w-4 h-4 text-blue-500" />
              <span>{project.forks} forks</span>
            </div>
          </div>
        )}

        <div className="flex space-x-4 pt-4">
          <Button asChild className="flex-1">
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <Eye className="w-4 h-4 mr-2" />
              Live Demo
            </a>
          </Button>
          <Button variant="outline" asChild className="flex-1">
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View Code
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
