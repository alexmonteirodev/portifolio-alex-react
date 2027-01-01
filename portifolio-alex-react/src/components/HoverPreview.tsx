import type { ReactNode } from "react";

// Card shown to the right of a link on hover or keyboard focus (desktop only).
// Pass `shot` to show a screenshot of the profile instead of the text card.
const HoverPreview = ({
  children,
  icon,
  name,
  handle,
  shot,
}: {
  children: ReactNode;
  icon: string;
  name: string;
  handle: string;
  shot?: string;
}) => (
  <div className="group/preview relative w-fit">
    {children}
    <div
      aria-hidden="true"
      className="pointer-events-none invisible absolute left-full top-1/2 z-30 ml-6 hidden w-72 -translate-x-3 -translate-y-1/2 -rotate-2 scale-95 overflow-hidden rounded-2xl border border-gray-200 bg-white opacity-0 shadow-xl transition-all duration-300 ease-out group-focus-within/preview:visible group-focus-within/preview:translate-x-0 group-focus-within/preview:rotate-0 group-focus-within/preview:scale-100 group-focus-within/preview:opacity-100 group-hover/preview:visible group-hover/preview:translate-x-0 group-hover/preview:rotate-0 group-hover/preview:scale-100 group-hover/preview:opacity-100 motion-reduce:transition-none md:block"
    >
      {shot ? (
        <img className="block w-full" src={shot} alt="" />
      ) : (
        <div className="flex flex-row items-center gap-3 p-4">
          <img className="h-10 w-10" src={icon} alt="" />
          <div>
            <p className="font-bold">{name}</p>
            <p className="text-sm text-gray-400">{handle}</p>
          </div>
        </div>
      )}
    </div>
  </div>
);

export default HoverPreview;
