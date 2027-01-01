import { useEffect, useState } from "react";

type Item = { img: string; title: string };

const LABELS = ["Web", "Mobile", "Workflow", "Product"];
const COLUMNS = LABELS.length;
const MIN_MS = 900; // each wait is random, so the cubes never follow an order
const MAX_MS = 2600;
const HALF = 20; // half of the cube height (h-10)

const Cube = ({ group }: { group: Item[] }) => {
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const wait = MIN_MS + Math.random() * (MAX_MS - MIN_MS);
    const id = setTimeout(() => setTurn((t) => t + 1), wait);
    return () => clearTimeout(id);
  }, [turn]);

  return (
    <div className="h-10 perspective-midrange">
      <div
        className="relative h-full w-full transform-3d transition-transform duration-500 ease-in-out motion-reduce:transition-none"
        style={{
          transform: `translateZ(-${HALF}px) rotateX(${turn * 90}deg)`,
        }}
      >
          {[0, 1, 2, 3].map((face) => {
            // keeps the outgoing face intact and preloads the next ones
            const first = turn - 1;
            const step = first + ((((face - first) % 4) + 4) % 4);
            const item =
              group[((step % group.length) + group.length) % group.length];

            return (
              <div
                key={face}
                className="absolute inset-0 flex flex-row items-center gap-1.5 md:gap-2 backface-hidden"
                style={{
                  transform: `rotateX(${face * -90}deg) translateZ(${HALF}px)`,
                }}
              >
                <img className="h-4 w-4 md:h-5 md:w-5 shrink-0" src={item.img} alt="" />
                <p className="text-xs leading-tight md:text-xl">
                  {item.title}
                </p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

const StackCubes = ({ items }: { items: Item[] }) => (
  <div className="grid grid-cols-4 gap-2 w-full">
    {LABELS.map((label, column) => (
      <div key={label} className="flex min-w-0 flex-col gap-1">
        <p className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-gray-400">
          {label}
        </p>
        <Cube group={items.filter((_, i) => i % COLUMNS === column)} />
      </div>
    ))}
  </div>
);

export default StackCubes;
