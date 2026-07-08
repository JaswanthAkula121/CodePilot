import PageHeader from "../components/ui/PageHeader";
import PracticeTable from "../components/ui/PracticeTable";

export default function Practice() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Practice"
        subtitle="Track and manage your coding problems."
      />

      <PracticeTable />
    </div>
  );
}