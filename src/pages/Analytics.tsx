import AnalyticsCard from "../components/ui/AnalyticsCard";
import PageHeader from "../components/ui/PageHeader";
import { analytics } from "../lib/analytics";

export default function Analytics() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Analytics"
        subtitle="Monitor your coding performance."
      />

      <div className="grid grid-cols-2 gap-6">
        {analytics.map((item) => (
          <AnalyticsCard
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}
      </div>
    </div>
  );
}