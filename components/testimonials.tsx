import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    content:
      "This platform transformed how we ship features. What used to take weeks now takes days. The deployment experience is phenomenal.",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    rating: 5,
    initials: "SC",
  },
  {
    content:
      "The best developer experience I've encountered. From local development to production, everything just works seamlessly.",
    author: "Michael Rodriguez",
    role: "Lead Engineer at DataSync",
    rating: 5,
    initials: "MR",
  },
  {
    content:
      "Outstanding platform with incredible performance. The global edge network ensures our users get blazing fast load times everywhere.",
    author: "Emma Thompson",
    role: "Founder at AppVenture",
    rating: 5,
    initials: "ET",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-balance">Loved by developers worldwide</h2>
          <p className="text-lg text-muted-foreground text-pretty">Join thousands of teams building amazing products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-accent/20 mb-4" />

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-foreground mb-6 leading-relaxed text-pretty">{testimonial.content}</p>

                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
