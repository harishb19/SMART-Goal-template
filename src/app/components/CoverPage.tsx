import { LucideIcon } from "lucide-react";

interface CoverPageProps {
  data: {
    badge: string;
    title: string;
    subtitle: string;
    stats: {
      icon: LucideIcon;
      label: string;
      color: string;
    }[];
    description: string;
    footer: {
      team: string;
      date: string;
    };
  };
}

export function CoverPage({ data }: CoverPageProps) {
  const { badge, title, subtitle, stats, description, footer } = data;
  // Dynamic icon mapping would be better but for now we trust the icon component is passed or we render it.
  // Wait, I passed the actual Icon component in data.ts. So I can use it directly.

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-12 min-h-[600px] flex flex-col justify-between">
      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
            {/* Hardcoded icon for badge for now, or could come from data if dynamic */}
            <span className="text-sm text-blue-600">{badge}</span>
          </div>
        </div>

        <h1 className="text-5xl font-bold text-slate-900 mb-4">
          {title}
        </h1>

        <h2 className="text-2xl text-slate-600 mb-12">
          {subtitle}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            // We need to handle color dynamically or map it.
            // The original used specific tailwind classes.
            // I'll create a helper or just interpret the color string for simple mapping if needed, 
            // but effectively I should probably map the 'color' string to classes.
            // Let's assume standard colors for now or map them.
            const colorMap: Record<string, { bg: string, text: string }> = {
              blue: { bg: "bg-blue-100", text: "text-blue-600" },
              purple: { bg: "bg-purple-100", text: "text-purple-600" },
              green: { bg: "bg-green-100", text: "text-green-600" },
              orange: { bg: "bg-orange-100", text: "text-orange-600" }
            };
            const colors = colorMap[stat.color] || colorMap.blue;

            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className={`w-16 h-16 ${colors.bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`size-8 ${colors.text}`} />
                </div>
                <span className="text-sm text-slate-600">{stat.label}</span>
              </div>
            );
          })}
        </div>

        <p className="text-slate-500 max-w-2xl">
          {description}
        </p>
      </div>

      <div className="border-t border-slate-200 pt-6 mt-8">
        <div className="flex justify-between items-center text-sm text-slate-500">
          <span>{footer.team}</span>
          <span>{footer.date}</span>
        </div>
      </div>
    </div>
  );
}