import { useState } from "react";

import PageHeader from "../components/ui/PageHeader";
import PracticeToolbar from "../components/ui/PracticeToolbar";
import PracticeTable from "../components/ui/PracticeTable";

export default function Practice() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Practice"
        subtitle="Track and manage your coding problems."
      />

      <PracticeToolbar
        search={search}
        setSearch={setSearch}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />

      <PracticeTable
        search={search}
        difficulty={difficulty}
      />
    </div>
  );
}