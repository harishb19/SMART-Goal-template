import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (page: number) => void;
}

export function Navigation({
  currentPage,
  totalPages,
  onNavigate,
}: NavigationProps) {
  const pageNames = [
    "Cover",
    "Executive Summary",
    "Goal 1: I/O Ownership",
    "Goal 2: Lead/Support RIA",
    "Goal 3: Influence & Bureaucracy",
    "Goal 4: Communication",
    "Success Criteria",
    "Roadmap",
  ];

  return (
    <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={() =>
            onNavigate(Math.max(0, currentPage - 1))
          }
          disabled={currentPage === 0}
          className="gap-2"
        >
          <ChevronLeft className="size-4" />
          Previous
        </Button>

        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="text-sm text-slate-500">
            Page {currentPage + 1} of {totalPages + 1}
          </div>
          <div className="text-sm font-medium text-slate-900">
            {pageNames[currentPage]}
          </div>

          <div className="flex gap-2 mt-2">
            {Array.from({ length: totalPages + 1 }).map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() => onNavigate(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentPage
                      ? "bg-blue-600 w-8"
                      : "bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to ${pageNames[index]}`}
                />
              ),
            )}
          </div>
        </div>

        <Button
          variant="outline"
          onClick={() =>
            onNavigate(Math.min(totalPages, currentPage + 1))
          }
          disabled={currentPage === totalPages}
          className="gap-2"
        >
          Next
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}