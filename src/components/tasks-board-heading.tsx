import { Dot } from "./dot";

export const TasksBoardHeading = () => (
  <div className="flex gap-1 flex-col">
    <h1 className="text-3xl sm:text-4xl font-bold text-primary tracking-tighter">
      <span className="sr-only">to-do list</span>
      <span aria-hidden="true">
        t<Dot />
        -d
        <Dot /> list
      </span>
    </h1>
    <p className="text-xs sm:text-sm font-medium text-highlight uppercase tracking-wider">
      <span
        aria-hidden="true"
        className="size-2.25 bg-highlight rounded-full inline-block mr-1.5"
      />{" "}
      Keep track of what matters
    </p>
  </div>
);
