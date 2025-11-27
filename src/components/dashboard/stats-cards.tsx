import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ColorKey = "primary" | "secondary" | "third" | "purpleShade";

const colorClasses: Record<ColorKey, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  third: "bg-third text-third-foreground",
  purpleShade: "bg-purpleShade text-purpleShade-foreground",
};

type Stat = {
  label: string;
  value: string;
  change?: string;
  color: ColorKey;
};

function BackgroundShapes({ color }: { color: ColorKey }) {
  const shapeColor = cn(
    color === "secondary"
      ? "bg-secondary-foreground/5"
      : color === "third"
      ? "bg-[#69d2db]"
      : color === "purpleShade"
      ? "bg-[#b3a1f7]"
      : "bg-primary-foreground/10"
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Circle top-right */}
      <span
        className={cn(
          "absolute -right-8 -top-8 size-24 rounded-full",
          shapeColor
        )}
      />
      {/* Diamond bottom-left */}
      <span
        className={cn(
          "absolute -left-8 -bottom-8 size-20 rotate-45",
          shapeColor
        )}
        style={{ borderRadius: "0.4rem" }}
      />
      {/* Dots cluster */}
      <span
        className={cn("absolute right-10 bottom-6 grid grid-cols-3 gap-2", "")}
      >
        <span className={cn("h-2 w-2 rounded-full", shapeColor)} />
        <span className={cn("h-2 w-2 rounded-full", shapeColor)} />
        <span className={cn("h-2 w-2 rounded-full", shapeColor)} />
        <span className={cn("h-2 w-2 rounded-full", shapeColor)} />
        <span className={cn("h-2 w-2 rounded-full", shapeColor)} />
        <span className={cn("h-2 w-2 rounded-full", shapeColor)} />
      </span>
    </div>
  );
}

function StatCard({ stat }: { stat: Stat }) {
  const color = colorClasses[stat.color];
  return (
    <Card className={cn("relative overflow-hidden", color)}>
      <BackgroundShapes color={stat.color} />
      <CardHeader className="relative">
        <CardTitle className="text-sm font-medium text-black">
          {stat.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="text-2xl font-bold text-black">{stat.value}</div>
        {stat.change ? (
          <p className="text-xs opacity-90 mt-1 text-gray-900">{stat.change}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function StatsCards() {
  const stats: Stat[] = [
    {
      label: "Total Sales",
      value: "$24,560",
      change: "+12.4% from last week",
      color: "primary",
    },
    {
      label: "Active Users",
      value: "8,142",
      change: "+3.1% this month",
      color: "secondary",
    },
    {
      label: "New Orders",
      value: "1,276",
      change: "-1.2% today",
      color: "third",
    },
    {
      label: "Bounce Rate",
      value: "34.6%",
      change: "-0.9% vs prev.",
      color: "purpleShade",
    },
  ];

  return (
    <section aria-label="Key metrics">
      {/* Mobile: horizontal carousel with scroll-snap; Desktop: 4-col grid */}
      <div
        className={cn(
          // Mobile carousel
          "flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 -mx-4",
          // hide scrollbars (cross-browser)
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          // Desktop grid
          "md:grid md:grid-cols-4 md:gap-6 md:px-0 md:mx-0 md:overflow-visible"
        )}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className={cn(
              "snap-start shrink-0 w-[16rem]",
              "md:w-auto md:shrink"
            )}
          >
            <StatCard stat={s} />
          </div>
        ))}
      </div>
    </section>
  );
}
