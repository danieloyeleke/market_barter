import { Sparkles, Repeat, Gift, Users, Camera, ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import KarmaWallet from "@/components/KarmaWallet";
import HowItWorks from "@/components/HowItWorks";
import FeaturedItems from "@/components/FeaturedItems";
import CommunityFeed from "@/components/CommunityFeed";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Background decoration */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-karma/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto max-w-6xl relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
                <Sparkles className="w-4 h-4 text-karma" />
                <span className="text-sm font-medium text-secondary-foreground">Trade with purpose</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight">
                Don't sell it.{" "}
                <span className="text-gradient-karma">Karma</span> it.
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                Trade your pre-loved items for karma points, not cash. Build community, embrace sustainability, and find treasures you actually need.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="hero" size="lg" className="group">
                  <Camera className="w-5 h-5" />
                  List your first item
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button variant="outline" size="lg">
                  Explore Karma Market
                </Button>
              </div>
              
              <div className="flex items-center gap-6 justify-center lg:justify-start pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-bold text-primary"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">2,847+ traders</p>
                  <p className="text-sm text-muted-foreground">sharing good karma</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <KarmaWallet />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Featured Items */}
      <FeaturedItems />

      {/* Community Feed */}
      <CommunityFeed />

      {/* CTA Section */}
      <section className="px-4 py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20">
            <Heart className="w-4 h-4" />
            <span className="text-sm font-medium">Join the movement</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold">
            Ready to trade with karma?
          </h2>
          
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Start listing items you no longer need and discover amazing finds from your community. Every trade makes the world a little greener.
          </p>
          
          <Button variant="karma" size="lg" className="mt-4">
            <Sparkles className="w-5 h-5" />
            Get started for free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full gradient-karma flex items-center justify-center">
                <Repeat className="w-4 h-4 text-foreground" />
              </div>
              <span className="text-xl font-display font-bold">KarmaLoop</span>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © 2024 KarmaLoop. Trading with purpose.
            </p>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Community</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Help</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
