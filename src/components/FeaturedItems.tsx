import { Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const items = [
  {
    id: 1,
    title: "Vintage Leather Jacket",
    karma: 120,
    image: "🧥",
    owner: "Sarah M.",
    location: "Brooklyn, NY",
    condition: "Like New",
  },
  {
    id: 2,
    title: "KitchenAid Stand Mixer",
    karma: 200,
    image: "🍳",
    owner: "Mike R.",
    location: "Queens, NY",
    condition: "Good",
  },
  {
    id: 3,
    title: "Nike Air Max 90",
    karma: 85,
    image: "👟",
    owner: "Alex J.",
    location: "Manhattan, NY",
    condition: "Excellent",
  },
  {
    id: 4,
    title: "Acoustic Guitar",
    karma: 150,
    image: "🎸",
    owner: "Lisa T.",
    location: "Hoboken, NJ",
    condition: "Good",
  },
  {
    id: 5,
    title: "Polaroid Camera",
    karma: 95,
    image: "📷",
    owner: "Chris P.",
    location: "Jersey City, NJ",
    condition: "Like New",
  },
  {
    id: 6,
    title: "Yoga Mat Bundle",
    karma: 45,
    image: "🧘",
    owner: "Emma W.",
    location: "Brooklyn, NY",
    condition: "New",
  },
];

const FeaturedItems = () => {
  return (
    <section id="marketplace" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Karma Market
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Discover amazing items from your community. Every trade keeps things out of landfills.
            </p>
          </div>
          <Button variant="outline" className="self-start md:self-auto">
            View all listings
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft border border-border hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image area */}
              <div className="relative aspect-square bg-secondary/50 flex items-center justify-center">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {item.image}
                </span>
                
                {/* Wishlist button */}
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm shadow-soft flex items-center justify-center text-muted-foreground hover:text-accent transition-colors">
                  <Heart className="w-5 h-5" />
                </button>

                {/* Condition badge */}
                <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-card/80 backdrop-blur-sm text-xs font-medium text-foreground">
                  {item.condition}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{item.location}</span>
                    <span>•</span>
                    <span>{item.owner}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gradient-karma">{item.karma}</span>
                    <span className="text-karma text-lg">✦</span>
                  </div>
                  <Button variant="default" size="sm">
                    Request
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedItems;
