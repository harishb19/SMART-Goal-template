import { Card } from "./ui/card";
import { Trophy, LucideIcon } from "lucide-react";

interface SuccessCriteriaProps {
  data: {
    title: string;
    subtitle: string;
    outcomes: {
      icon: LucideIcon;
      title: string;
      description: string;
      metrics: string[];
      color: string;
    }[];
    strategicAlignment: {
      title: string;
      text: string;
      details: {
        label: string;
        value: string;
      }[];
    };
  };
}

export function SuccessCriteria({ data }: SuccessCriteriaProps) {
  const { title, subtitle, outcomes, strategicAlignment } = data;

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; iconBg: string; border: string }> = {
      blue: { bg: "bg-blue-50", text: "text-blue-600", iconBg: "bg-blue-100", border: "border-blue-200" },
      purple: { bg: "bg-purple-50", text: "text-purple-600", iconBg: "bg-purple-100", border: "border-purple-200" },
      green: { bg: "bg-green-50", text: "text-green-600", iconBg: "bg-green-100", border: "border-green-200" },
      orange: { bg: "bg-orange-50", text: "text-orange-600", iconBg: "bg-orange-100", border: "border-orange-200" },
      // Default fallback
      default: { bg: "bg-slate-50", text: "text-slate-600", iconBg: "bg-slate-100", border: "border-slate-200" }
    };
    return colors[color] || colors.default;
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-12">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
          <Trophy className="size-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-3">{title}</h1>
        <p className="text-lg text-slate-600">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {outcomes.map((outcome, index) => {
          const colors = getColorClasses(outcome.color);
          const Icon = outcome.icon;

          return (
            <Card key={index} className={`p-6 ${colors.bg} border-2 ${colors.border} hover:shadow-xl transition-all`}>
              <div className="flex items-start gap-4 mb-4">
                <div className={`${colors.iconBg} rounded-xl p-3 flex-shrink-0`}>
                  <Icon className={`size-6 ${colors.text}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{outcome.title}</h3>
                  <p className="text-slate-700 text-sm">{outcome.description}</p>
                </div>
              </div>

              <div className="space-y-2">
                {outcome.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} className="flex items-center gap-2 text-sm">
                    <div className={`w-1.5 h-1.5 rounded-full ${colors.iconBg}`}></div>
                    <span className="text-slate-600">{metric}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-8 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <h3 className="text-2xl font-semibold mb-4">{strategicAlignment.title}</h3>
        <p className="text-slate-200 leading-relaxed mb-6">
          {strategicAlignment.text}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-700">
          {strategicAlignment.details.map((detail, index) => (
            <div key={index}>
              <p className="text-slate-400 text-sm mb-1">{detail.label}</p>
              <p className="text-white font-semibold">{detail.value}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
