import { Card } from "./ui/card";
import { CheckCircle2 } from "lucide-react";

interface ExecutiveSummaryProps {
  data: {
    title: string;
    subtitle: string;
    vision: {
      title: string;
      text: string;
    };
    focusAreas: {
      title: string;
      description: string;
      impact: string;
    }[];
    outcomes: string[];
  };
}

export function ExecutiveSummary({ data }: ExecutiveSummaryProps) {
  const { title, subtitle, vision, focusAreas, outcomes } = data;

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">{title}</h1>
        <p className="text-lg text-slate-600">
          {subtitle}
        </p>
      </div>

      <div className="mb-10 p-6 bg-blue-50 rounded-xl border border-blue-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-3">{vision.title}</h3>
        <p className="text-slate-700 leading-relaxed">
          {vision.text}
        </p>
      </div>

      <div className="space-y-4 mb-10">
        <h3 className="text-xl font-semibold text-slate-900 mb-4">Four Strategic Focus Areas</h3>

        {focusAreas.map((area, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <CheckCircle2 className="size-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-900 mb-1">{area.title}</h4>
                <p className="text-slate-600 text-sm mb-2">{area.description}</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
                  <span className="text-xs font-medium text-slate-700">{area.impact}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="p-6 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-3">Expected Outcomes by End of 2026</h3>
        <ul className="space-y-2">
          {outcomes.map((outcome, index) => (
            <li key={index} className="flex items-start gap-2 text-slate-700">
              <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}