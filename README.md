# Presentation Template

A React-based interactive presentation template built with Vite and Tailwind CSS. This project allows you to create professional, data-driven presentations/proposals by simply editing a configuration file, without needing to touch the UI code.

## Features

-   **Data-Driven**: All content is managed in a single TypeScript file.
-   **Responsive Design**: Built with Tailwind CSS for mobile and desktop compatibility.
-   **Interactive Components**: Includes animated goals, roadmap, and success criteria cards.
-   **Modern Tech Stack**: React, Vite, TypeScript, and Lucide React icons.

## Getting Started

### Prerequisites

-   Node.js (v18 or higher recommended, tested with v22)

### Installation

1.  Clone the repository.
2.  Install dependencies:

    ```bash
    npm install
    ```

### Running Locally

Start the development server:

```bash
npm start
```

This will run the application at `http://localhost:5173` (or similar).

## How to Customize

You do not need to modify the React components to change the content.

1.  Open **`src/app/data.ts`**.
2.  Edit the `presentationData` object to match your specific needs:
    -   **Cover Page**: Update the title, subtitle, and key statistics.
    -   **Executive Summary**: Define your vision and strategic focus areas.
    -   **Goals**: Add your SMART goals, including specific metrics and timelines.
    -   **Success Criteria**: Define what success looks like with verified outcomes.
    -   **Roadmap**: Plan your execution quarters in the roadmap section.

The UI will automatically adapt to display your data.

## Building for Production

To create a static build for deployment:

```bash
npm run build
```

The output will be in the `dist` folder, which can be hosted on any static site host (GitHub Pages, Vercel, Netlify, etc.).
