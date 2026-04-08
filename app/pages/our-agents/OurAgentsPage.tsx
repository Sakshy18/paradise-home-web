import { AgentsGridSection } from "./sections/AgentsGridSection";
import { OurAgentsTopSection } from "./sections/OurAgentsTopSection";

export function OurAgentsPage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <OurAgentsTopSection />
        <AgentsGridSection />
      </main>
    </div>
  );
}
