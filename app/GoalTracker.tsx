import type { Puzzle } from "../core/mod.ts";
import { hasCrate } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goals = puzzle.layout.goals;
  const filled = goals.filter((pos) => hasCrate(puzzle, pos)).length;
  return (
    <p>
      Goals filled: {filled} of {goals.length}
    </p>
  );
}
