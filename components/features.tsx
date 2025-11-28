"use client"

import { useState } from "react"

import { Zap, Shield, Rocket, Globe, Code2, BarChart3, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Performance",
    description:
      "Optimized for speed with edge computing and global CDN. Your users get instant responses from anywhere in the world.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description:
      "Bank-level encryption, automatic SSL, and compliance certifications built in. Your data is always protected.",
  },
  {
    icon: Rocket,
    title: "Deploy in Seconds",
    description:
      "Push to deploy with zero configuration. Automatic scaling handles traffic spikes without any manual intervention.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description:
      "Deploy to 100+ locations worldwide. Handle millions of requests with automatic scaling and zero downtime.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description:
      "Get insights into your application performance with detailed metrics, monitoring, and custom dashboards.",
  },
  {
    icon: Code2,
    title: "Developer Experience",
    description: "Modern CLI tools, extensive documentation, and seamless integrations make shipping faster than ever.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together with built-in collaboration tools, role-based access, and workflow automation.",
  },
]

export function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="features" className="py-20 sm:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Everything you need to build great products
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Powerful features designed for modern development teams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="bg-card border-border hover:border-accent/50 transition-all duration-300 group hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${hoveredIndex === index ? "from-primary/10 to-primary/20" : "from-transparent to-transparent"} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <CardContent className="p-6 relative">
                <div
                  className={`mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${hoveredIndex === index ? "from-primary/10 to-primary/20" : "from-transparent to-transparent"} p-3 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="h-6 w-6 text-accent group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground group-hover:text-foreground transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed group-hover:text-muted-foreground/90">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
