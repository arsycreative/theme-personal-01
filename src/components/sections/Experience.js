"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Building,
  Calendar,
  MapPin,
  ChevronRight,
  Award,
  Users,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EXPERIENCES } from "@/lib/constants";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from "@/lib/utils";
import Image from "next/image";

const education = [
  {
    degree: "Master of Computer Science",
    school: "Stanford University",
    period: "2018 - 2020",
    gpa: "3.8/4.0",
    image:
      "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=400&h=300&fit=crop",
  },
  {
    degree: "Bachelor of Software Engineering",
    school: "UC Berkeley",
    period: "2014 - 2018",
    gpa: "3.7/4.0",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=300&fit=crop",
  },
];

const achievements = [
  {
    title: "Employee of the Year 2023",
    organization: "TechCorp Inc.",
    description:
      "Recognized for outstanding performance and leadership in driving innovation.",
    icon: Award,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Team Lead Excellence",
    organization: "TechCorp Inc.",
    description:
      "Successfully led and mentored a team of 8 developers on critical projects.",
    icon: Users,
    color: "from-blue-500 to-purple-500",
  },
  {
    title: "Performance Optimization",
    organization: "StartupXYZ",
    description:
      "Improved application performance by 60% through code optimization.",
    icon: TrendingUp,
    color: "from-green-500 to-teal-500",
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState("experience");

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/5 via-transparent to-purple-900/5" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A timeline of my professional growth, achievements, and educational
            background
          </p>
        </motion.div>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-12"
        >
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="achievements">Awards</TabsTrigger>
          </TabsList>

          <TabsContent value="experience" className="space-y-8">
            {/* Experience Timeline */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-12"
            >
              {EXPERIENCES.map((experience, index) => (
                <motion.div
                  key={experience.company}
                  variants={fadeInUp}
                  className="relative"
                >
                  {/* Timeline Line */}
                  {index !== EXPERIENCES.length - 1 && (
                    <div className="absolute left-6 top-20 w-0.5 h-32 bg-gradient-to-b from-purple-500 to-pink-500 opacity-30" />
                  )}

                  <div className="flex items-start space-x-6">
                    {/* Timeline Dot */}
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Building className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="flex-1"
                    >
                      <Card className="glass-effect border-muted/20 hover:border-primary/30 transition-all overflow-hidden group">
                        <CardContent className="p-8">
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                            <div className="space-y-2">
                              <h3 className="text-2xl font-bold group-hover:gradient-text transition-all">
                                {experience.title}
                              </h3>
                              <div className="flex items-center space-x-4 text-muted-foreground">
                                <div className="flex items-center space-x-2">
                                  <Building className="w-4 h-4" />
                                  <span className="font-medium">
                                    {experience.company}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Calendar className="w-4 h-4" />
                                  <span>{experience.period}</span>
                                </div>
                              </div>
                            </div>
                            <Badge className="mt-2 lg:mt-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                              Current
                            </Badge>
                          </div>

                          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                            {experience.description}
                          </p>

                          <div className="space-y-4">
                            <h4 className="font-semibold text-lg">
                              Key Achievements:
                            </h4>
                            <ul className="space-y-3">
                              {experience.achievements.map((achievement, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: -20 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start space-x-3"
                                >
                                  <ChevronRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                  <span className="text-muted-foreground">
                                    {achievement}
                                  </span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="education" className="space-y-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={edu.school}
                  variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="overflow-hidden glass-effect border-muted/20 hover:border-primary/30 transition-all group h-full">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={edu.image}
                        alt={edu.school}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <Badge className="absolute top-4 right-4 bg-primary/90">
                        GPA: {edu.gpa}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center space-x-2 text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.school}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="glass-effect border-muted/20 hover:border-primary/30 transition-all text-center group h-full">
                    <CardContent className="p-8">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-full mb-6 shadow-lg`}
                      >
                        <achievement.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                        {achievement.title}
                      </h3>
                      <p className="text-primary font-medium mb-4">
                        {achievement.organization}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {achievement.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Career Summary */}
        <motion.div {...fadeInUp} className="mt-20 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">5+</h4>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">50+</h4>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">3</h4>
              <p className="text-muted-foreground">Major Awards</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold gradient-text">8</h4>
              <p className="text-muted-foreground">Team Members Led</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
