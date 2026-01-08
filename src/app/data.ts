import { Target, TrendingUp, Users, Zap, Calendar, CheckCircle2, Trophy, MessageSquare } from "lucide-react";

export const presentationData = {
    coverPage: {
        badge: "[Proposal/Presentation Type]",
        title: "[Year] SMART Goals",
        subtitle: "[Primary Goal 1] & [Primary Goal 2]",
        stats: [
            { icon: Target, label: "[Focus Area 1]", color: "blue" },
            { icon: Users, label: "[Focus Area 2]", color: "purple" },
            { icon: TrendingUp, label: "[Focus Area 3]", color: "green" },
            { icon: Zap, label: "[Focus Area 4]", color: "orange" }
        ],
        description: "[Brief description of the main objectives and expectations set in this proposal].",
        footer: {
            team: "[Your Team Name]",
            date: "[Month Year]"
        }
    },
    executiveSummary: {
        title: "Executive Summary",
        subtitle: "[Subtitle summarizing the essence of the goals]",
        vision: {
            title: "[Year] Vision",
            text: "This proposal captures SMART goals based on outcomes of [context/discussions]. These goals reflect [key theme 1], [key theme 2], and expectations around [values/behaviors]. They align with the company's [Strategy Name] strategy and position for [Career Level] impact."
        },
        focusAreas: [
            {
                title: "[Focus Area Title 1]",
                description: "[Description of the focus area and ownership expectations]",
                impact: "[Quantifiable impact or key outcome]"
            },
            {
                title: "[Focus Area Title 2]",
                description: "[Description of the second focus area]",
                impact: "[Quantifiable impact or key outcome]"
            },
            {
                title: "[Focus Area Title 3]",
                description: "[Description of the third focus area]",
                impact: "[Quantifiable impact or key outcome]"
            },
            {
                title: "[Focus Area Title 4]",
                description: "[Description of the fourth focus area]",
                impact: "[Quantifiable impact or key outcome]"
            }
        ],
        outcomes: [
            "[Outcome 1: e.g., System operating with reduced defects]",
            "[Outcome 2: e.g., Demonstrated leadership behaviors]",
            "[Outcome 3: e.g., Meaningful contributions to X]",
            "[Outcome 4: e.g., Stronger communication and visibility]"
        ]
    },
    goals: [
        {
            id: 1,
            title: "[Goal 1: Title]",
            specific: "[Specific: What exactly will you accomplish?]",
            measurable: [
                "[Metric 1]",
                "[Metric 2]",
                "[Metric 3]",
                "[Metric 4]"
            ],
            achievable: "[Achievable: How is this realistic based on your skills/resources?]",
            relevant: "[Relevant: Why does this matter to the business?]",
            timeBound: [
                "[Milestone 1 by Date]",
                "[Milestone 2 by Date]"
            ],
            metrics: {
                target: 100, // Numeric target
                description: "[Primary Metric Description]"
            }
        },
        {
            id: 2,
            title: "[Goal 2: Title]",
            specific: "[Specific description of the goal]",
            measurable: [
                "[Metric 1]",
                "[Metric 2]",
                "[Metric 3]",
                "[Metric 4]"
            ],
            achievable: "[Why is this achievable?]",
            relevant: "[Why is this relevant?]",
            timeBound: [
                "[Milestone 1]",
                "[Milestone 2]"
            ],
            metrics: {
                target: 5,
                description: "[Primary Metric Description]"
            }
        },
        {
            id: 3,
            title: "[Goal 3: Title]",
            specific: "[Specific description of the goal]",
            measurable: [
                "[Metric 1]",
                "[Metric 2]",
                "[Metric 3]"
            ],
            achievable: "[Why is this achievable?]",
            relevant: "[Why is this relevant?]",
            timeBound: [
                "[Milestone 1]",
                "[Milestone 2]"
            ],
            metrics: {
                target: 3,
                description: "[Primary Metric Description]"
            }
        },
        {
            id: 4,
            title: "[Goal 4: Title]",
            specific: "[Specific description of the goal]",
            measurable: [
                "[Metric 1]",
                "[Metric 2]",
                "[Metric 3]"
            ],
            achievable: "[Why is this achievable?]",
            relevant: "[Why is this relevant?]",
            timeBound: [
                "[Milestone 1]",
                "[Milestone 2]"
            ],
            metrics: {
                target: 100,
                description: "[Primary Metric Description]"
            }
        }
    ],
    successCriteria: {
        title: "Success Criteria",
        subtitle: "What success looks like by the end of [Year]",
        outcomes: [
            {
                icon: Target,
                title: "[Success Pillar 1]",
                description: "[Description of success in this pillar]",
                metrics: ["[Metric A]", "[Metric B]", "[Metric C]"],
                color: "blue"
            },
            {
                icon: TrendingUp,
                title: "[Success Pillar 2]",
                description: "[Description of success in this pillar]",
                metrics: ["[Metric A]", "[Metric B]", "[Metric C]"],
                color: "purple"
            },
            {
                icon: Users,
                title: "[Success Pillar 3]",
                description: "[Description of success in this pillar]",
                metrics: ["[Metric A]", "[Metric B]", "[Metric C]"],
                color: "green"
            },
            {
                icon: MessageSquare,
                title: "[Success Pillar 4]",
                description: "[Description of success in this pillar]",
                metrics: ["[Metric A]", "[Metric B]", "[Metric C]"],
                color: "orange"
            }
        ],
        strategicAlignment: {
            title: "Strategic Alignment",
            text: "This SMART plan aligns [alignment point 1] with [alignment point 2], and serves as a foundation for [purpose of the plan]. It directly supports [Team/Project Name]'s stability and the broader [Company Strategy] strategy.",
            details: [
                { label: "Timeline", value: "Full Year [Year]" },
                { label: "Review Cadence", value: "[e.g., Quarterly Check-ins]" },
                { label: "Stakeholders", value: "[e.g., Engineering Leadership]" }
            ]
        }
    },
    roadmap: {
        badge: "[Year] Execution Roadmap",
        title: "Quarterly Roadmap",
        subtitle: "Detailed execution plan for [Primary Objective]",
        regain: {
            title: "[Stream 1 Name] Roadmap",
            quarters: [
                {
                    quarter: "Q1 [Year]",
                    items: [
                        { category: "[Category A]", title: "[Roadmap Item 1]" },
                        { category: "[Category B]", title: "[Roadmap Item 2]" },
                        { category: "[Category A]", title: "[Roadmap Item 3]" },
                        { category: "[Category C]", title: "[Roadmap Item 4]" }
                    ]
                },
                {
                    quarter: "Q2 [Year]",
                    items: [
                        { category: "[Category A]", title: "[Roadmap Item 1]" },
                        { category: "[Category B]", title: "[Roadmap Item 2]" }
                    ]
                },
                {
                    quarter: "Q3 [Year]",
                    items: [
                        { category: "[Category A]", title: "[Roadmap Item 1]" },
                        { category: "[Category C]", title: "[Roadmap Item 2]" }
                    ]
                },
                {
                    quarter: "Q4 [Year]",
                    items: [
                        { category: "TBD", title: "To be determined based on Q1-Q3 outcomes and priorities" }
                    ]
                }
            ]
        },
        ria: {
            title: "[Stream 2 Name] Roadmap",
            status: "TBD - To be defined",
            description: "Roadmap will be developed based on prioritization of [Initiatives] in Q1 [Year]"
        }
    }
};
