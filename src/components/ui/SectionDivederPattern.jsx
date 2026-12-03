export const SectionDividerPattern = ({ deg = 115 }) => {
  return (
    <div
      className={`h-10 w-full border-y border-black bg-[repeating-linear-gradient(${deg}deg,transparent_0,black_1px,transparent_2px,transparent_20px)]`}
    />
  );
};
