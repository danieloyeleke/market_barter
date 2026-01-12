import { Heart, MessageCircle, Repeat, Gift, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  {
    id: 1,
    user: {
      name: "Jessica Chen",
      avatar: "J",
      karma: 1240,
    },
    action: "listed",
    item: "Mid-century Modern Chair",
    itemEmoji: "🪑",
    karmaValue: 180,
    timeAgo: "2 hours ago",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    user: {
      name: "Marcus Johnson",
      avatar: "M",
      karma: 890,
    },
    action: "gifted 50 karma to",
    recipient: "@sarah.m",
    reason: "for the baby stroller fund 💝",
    timeAgo: "4 hours ago",
    likes: 67,
    comments: 12,
  },
  {
    id: 3,
    user: {
      name: "Emma Wilson",
      avatar: "E",
      karma: 2100,
    },
    action: "completed a trade with",
    recipient: "@alex.j",
    item: "Vintage Polaroid Camera",
    itemEmoji: "📷",
    karmaValue: 95,
    timeAgo: "6 hours ago",
    likes: 34,
    comments: 5,
  },
];

const CommunityFeed = () => {
  return (
    <section id="community" className="px-4 py-20 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Community Feed
          </h2>
          <p className="text-lg text-muted-foreground">
            See what your neighbors are trading and gifting
          </p>
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-card rounded-2xl p-6 shadow-soft border border-border hover:shadow-card transition-all duration-200"
            >
              <div className="flex gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center text-lg font-bold text-primary-foreground">
                    {post.user.avatar}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-foreground">{post.user.name}</span>
                        <span className="text-sm text-muted-foreground">{post.action}</span>
                        {post.recipient && (
                          <span className="font-semibold text-primary">{post.recipient}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs font-medium text-karma">{post.user.karma} ✦</span>
                      </div>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Item card if applicable */}
                  {post.item && (
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border">
                      <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center text-3xl">
                        {post.itemEmoji}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{post.item}</p>
                        {post.karmaValue && (
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-lg font-bold text-gradient-karma">{post.karmaValue}</span>
                            <span className="text-karma">✦</span>
                          </div>
                        )}
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  )}

                  {/* Gift reason */}
                  {post.reason && (
                    <p className="text-foreground">{post.reason}</p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-6 pt-2">
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors group">
                      <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                      <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-success transition-colors group">
                      <Repeat className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">Share</span>
                    </button>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-karma transition-colors group ml-auto">
                      <Gift className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">Gift Karma</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load more activity
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CommunityFeed;
