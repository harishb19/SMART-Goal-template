import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Target, TrendingUp, CheckCircle2, Calendar, Lightbulb } from "lucide-react";
import { Progress } from "./ui/progress";

interface Goal {
  id: number;
  title: string;
  specific: string;
  measurable: string[];
  achievable: string;
  relevant: string;
  timeBound: string[];
  metrics: {
    target: number;
    description: string;
  };
}

interface GoalDetailProps {
  goal: Goal;
}

export function GoalDetail({ goal }: GoalDetailProps) {
  const smartSections = [
    {
      letter: "S",
      title: "Specific",
      content: goal.specific,
      icon: Target,
      color: "blue"
    },
    {
      letter: "M",
      title: "Measurable",
      content: goal.measurable,
      icon: TrendingUp,
      color: "purple"
    },
    {
      letter: "A",
      title: "Achievable",
      content: goal.achievable,
      icon: CheckCircle2,
      color: "green"
    },
    {
      letter: "R",
      title: "Relevant",
      content: goal.relevant,
      icon: Lightbulb,
      color: "orange"
    },
    {
      letter: "T",
      title: "Time-bound",
      content: goal.timeBound,
      icon: Calendar,
      color: "red"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; iconBg: string }> = {
      blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-l-blue-500", iconBg: "bg-blue-100" },
      purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-l-purple-500", iconBg: "bg-purple-100" },
      green: { bg: "bg-green-50", text: "text-green-600", border: "border-l-green-500", iconBg: "bg-green-100" },
      orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-l-orange-500", iconBg: "bg-orange-100" },
      red: { bg: "bg-red-50", text: "text-red-600", border: "border-l-red-500", iconBg: "bg-red-100" }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-12">
      <div className="mb-8">
        <Badge variant="outline" className="mb-4">
          Goal {goal.id} of 4
        </Badge>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">{goal.title}</h1>
      </div>

      <div className="space-y-6">
        {smartSections.map((section) => {
          const colors = getColorClasses(section.color);
          const Icon = section.icon;
          
          return (
            <Card key={section.letter} className={`p-6 border-l-4 ${colors.border} hover:shadow-lg transition-shadow`}>
              <div className="flex items-start gap-4">
                <div className={`${colors.iconBg} rounded-xl p-3 flex-shrink-0`}>
                  <Icon className={`size-6 ${colors.text}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-8 h-8 ${colors.bg} rounded-lg flex items-center justify-center`}>
                      <span className={`font-bold ${colors.text}`}>{section.letter}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{section.title}</h3>
                  </div>
                  
                  {Array.isArray(section.content) ? (
                    <ul className="space-y-2">
                      {section.content.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-slate-700">
                          <CheckCircle2 className="size-4 text-slate-400 mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-700 leading-relaxed">{section.content}</p>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}