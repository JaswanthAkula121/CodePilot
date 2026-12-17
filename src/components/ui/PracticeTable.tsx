import type { PracticeStatus, SavedProblem } from "../../services/problem";

interface Props {
  problems: SavedProblem[];
  pending: boolean;
  onStatus: (id: string, status: PracticeStatus) => void;
}

export default function PracticeTable({ problems, pending, onStatus }: Props) {
  if (!problems.length) return <p className="rounded-lg bg-white p-5 text-slate-600">No matching problems.</p>;
  return (
    <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-slate-100">
          <tr>{["Problem", "Platform", "Difficulty", "Status"].map((label) =>
            <th key={label} scope="col" className="px-5 py-3">{label}</th>
          )}</tr>
        </thead>
        <tbody>
          {problems.map((problem) => {
            const status = ["Todo", "Attempted", "Solved"].find(
              (value) => value.toLowerCase() === problem.status.toLowerCase(),
            ) || "Todo";
            return (
              <tr key={problem.id} className="border-t">
                <td className="px-5 py-4">
                  {problem.title}
                  {!!problem.tags.length && <p className="text-sm text-slate-500">{problem.tags.join(", ")}</p>}
                </td>
                <td className="px-5 py-4">{problem.platform}</td>
                <td className="px-5 py-4">{problem.difficulty}</td>
                <td className="px-5 py-4">
                  <select aria-label={"Status for " + problem.title} value={status} disabled={pending}
                    onChange={(event) => onStatus(problem.id, event.target.value as PracticeStatus)}
                    className="rounded-lg border px-2 py-1">
                    <option>Todo</option><option>Attempted</option><option>Solved</option>
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
