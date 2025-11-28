import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/5 via-primary/5 to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-block mb-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Introducing our new platform
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6 leading-[1.1]">
              Get to know your <span className="text-primary">customers</span> with forms worth filling out
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Collect all the data you need to understand customers with forms designed to be refreshingly different.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-base px-8 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
              >
                Get started—it's free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 bg-card">
                <Play className="mr-2 h-4 w-4" />
                Watch demo
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-6">
              Free 14-day trial • No credit card required • Cancel anytime
            </p>
          </div>

          <div className="relative lg:h-[600px] h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-3 scale-95"></div>
            <div className="absolute inset-0 bg-card border-2 border-border rounded-3xl shadow-2xl p-8 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex gap-2">
                  <div className="w-20 h-2 bg-muted rounded"></div>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                <div className="h-8 bg-gradient-to-r from-primary to-accent rounded-lg w-3/4"></div>
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="h-32 bg-secondary rounded-xl border border-border flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20"></div>
                  </div>
                  <div className="h-32 bg-secondary rounded-xl border border-border flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-accent/20"></div>
                  </div>
                </div>

                <div className="h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-border"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-border">
          <p className="text-center text-sm text-muted-foreground mb-8">Trusted by innovative teams worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
            <div className="text-xl font-bold">NETFLIX</div>
            <div className="text-xl font-bold">Stripe</div>
            <div className="text-xl font-bold">Airbnb</div>
            <div className="text-xl font-bold">Shopify</div>
            <div className="text-xl font-bold">Microsoft</div>
          </div>
        </div>
      </div>
    </section>
  )
}
