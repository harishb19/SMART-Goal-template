import { CoverPage } from "./components/CoverPage";
import { ExecutiveSummary } from "./components/ExecutiveSummary";
import { GoalDetail } from "./components/GoalDetail";
import { SuccessCriteria } from "./components/SuccessCriteria";
import { Roadmap } from "./components/Roadmap";
import { presentationData } from "./data";

export default function App() {
  const { coverPage, executiveSummary, goals, successCriteria, roadmap } = presentationData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        <CoverPage data={coverPage} />
        <ExecutiveSummary data={executiveSummary} />
        {goals.map((goal) => (
          <GoalDetail key={goal.id} goal={goal} />
        ))}
        <SuccessCriteria data={successCriteria} />
        <Roadmap data={roadmap} />
      </div>
    </div>
  );
}