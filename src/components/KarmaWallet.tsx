import { Sparkles, TrendingUp, Gift } from "lucide-react";

const KarmaWallet = () => {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Main Card */}
      <div className="relative bg-card rounded-3xl p-6 shadow-card border border-border overflow-hidden">
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-karma/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Your Karma Balance</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-display font-bold text-gradient-karma">847</span>
                <span className="text-lg font-semibold text-karma">✦</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full gradient-karma flex items-center justify-center shadow-karma animate-pulse-soft">
              <Sparkles className="w-6 h-6 text-foreground" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-xs text-muted-foreground">Earned</span>
              </div>
              <p className="text-lg font-bold text-foreground">+245</p>
              <p className="text-xs text-muted-foreground">this month</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Gift className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Gifted</span>
              </div>
              <p className="text-lg font-bold text-foreground">50</p>
              <p className="text-xs text-muted-foreground">to friends</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Recent Activity</p>
            <div className="space-y-2">
              {[
                { action: "Received", item: "Vintage Jacket", points: "+85", avatar: "S" },
                { action: "Traded", item: "Coffee Table Book", points: "+45", avatar: "M" },
                { action: "Gifted", item: "to @jessica", points: "-20", avatar: "J" },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-background/50 hover:bg-secondary/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {activity.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{activity.item}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                  </div>
                  <span className={`text-sm font-bold ${activity.points.startsWith('+') ? 'text-success' : 'text-accent'}`}>
                    {activity.points} ✦
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl gradient-accent shadow-lg flex items-center justify-center animate-float">
        <span className="text-2xl">👟</span>
      </div>
      <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-xl bg-card shadow-card border border-border flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
        <span className="text-xl">📚</span>
      </div>
    </div>
  );
};

export default KarmaWallet;
