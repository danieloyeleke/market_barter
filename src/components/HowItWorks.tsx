import { Camera, Sparkles, ShoppingBag, Users, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Camera,
    title: "List an item",
    description: "Snap a picture of something you no longer need. Our AI suggests a karma value based on condition, brand, and demand.",
    color: "bg-primary/10 text-primary",
    emoji: "📸",
  },
  {
    icon: Sparkles,
    title: "Earn karma points",
    description: "Once another user picks up your item via delivery, meetup, or shipping, you receive the karma points instantly.",
    color: "bg-karma/20 text-karma",
    emoji: "✨",
  },
  {
    icon: ShoppingBag,
    title: "Spend your karma",
    description: "Browse your local karma market for items you want. See cool shoes? Use karma to get them!",
    color: "bg-accent/10 text-accent",
    emoji: "🛍️",
  },
  {
    icon: Users,
    title: "Connect & gift",
    description: "Follow friends, see what they're listing, and gift karma to someone who needs that baby stroller but doesn't have enough points.",
    color: "bg-success/10 text-success",
    emoji: "💝",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="px-4 py-20 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trading with karma is simple, sustainable, and community-driven.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-6 shadow-soft border border-border hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              {/* Step number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full gradient-karma flex items-center justify-center text-sm font-bold text-foreground shadow-karma">
                {index + 1}
              </div>

              <div className="space-y-4">
                <div className={`w-14 h-14 rounded-xl ${step.color} flex items-center justify-center`}>
                  <step.icon className="w-7 h-7" />
                </div>

                <h3 className="text-lg font-display font-bold text-foreground">
                  {step.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Decorative emoji */}
              <div className="absolute bottom-4 right-4 text-3xl opacity-10 group-hover:opacity-30 transition-opacity">
                {step.emoji}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
