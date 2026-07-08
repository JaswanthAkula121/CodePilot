import { problems } from "../../lib/problems";

interface Props {
  search: string;
  difficulty: string;
}

const difficultyColor = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

const statusColor = {
  Solved: "bg-blue-100 text-blue-700",
  Attempted: "bg-orange-100 text-orange-700",
  Todo: "bg-slate-200 text-slate-700",
};

export default function PracticeTable({
  search,
  difficulty,
}: Props) {
  const filtered = problems.filter((problem) => {
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDifficulty =
      difficulty === "All" ||
      problem.difficulty === difficulty;

    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-5 py-3 text-left">Problem</th>
            <th className="px-5 py-3 text-left">Topic</th>
            <th className="px-5 py-3 text-left">Difficulty</th>
            <th className="px-5 py-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((problem) => (
            <tr key={problem.id} className="border-t hover:bg-slate-50">
              <td className="px-5 py-4">{problem.title}</td>

              <td className="px-5 py-4">{problem.topic}</td>

              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-sm ${
                    difficultyColor[
                      problem.difficulty as keyof typeof difficultyColor
                    ]
                  }`}
                >
                  {problem.difficulty}
                </span>
              </td>

              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-sm ${
                    statusColor[
                      problem.status as keyof typeof statusColor
                    ]
                  }`}
                >
                  {problem.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}