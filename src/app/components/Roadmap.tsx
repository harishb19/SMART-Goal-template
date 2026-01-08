import { Badge } from "./ui/badge";
import { Calendar, CheckCircle2 } from "lucide-react";

interface RoadmapProps {
  data: {
    badge: string;
    title: string;
    subtitle: string;
    regain: {
      title: string;
      quarters: {
        quarter: string;
        items: {
          category: string;
          title: string;
        }[];
      }[];
    };
    ria: {
      title: string;
      status: string;
      description: string;
    };
  };
}

export function Roadmap({ data }: RoadmapProps) {
  const { badge, title, subtitle, regain, ria } = data;

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-12">
      <div className="mb-8">
        <Badge variant="outline" className="mb-4">
          <Calendar className="size-3 mr-1" />
          {badge}
        </Badge>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">{title}</h1>
        <p className="text-lg text-slate-600">{subtitle}</p>
      </div>

      {/* REGAIN Roadmap */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <CheckCircle2 className="size-6 text-blue-600" />
          {regain.title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {regain.quarters.map((quarter) => (
            <div key={quarter.quarter} className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-xl font-bold text-blue-600 mb-4">{quarter.quarter}</h3>
              <div className="space-y-2">
                {quarter.items.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <div className="mt-1 size-2 rounded-full bg-blue-400 flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-xs font-semibold text-slate-500">{item.category}:</span>
                      <span className="text-sm text-slate-700 ml-1">{item.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIA Roadmap */}
      <div className="bg-amber-50 rounded-xl p-8 border border-amber-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
          <CheckCircle2 className="size-6 text-amber-600" />
          {ria.title}
        </h2>
        <p className="text-lg text-amber-800 font-medium">{ria.status}</p>
        <p className="text-sm text-slate-600 mt-2">
          {ria.description}
        </p>
      </div>
    </div>
  );
}
