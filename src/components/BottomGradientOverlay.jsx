export const BottomGradientOverlay = () => {
  return (
    <div
      className="
        fixed bottom-0 left-0 w-full h-1/5
        pointer-events-none
        bg-[linear-gradient(to_top,var(--color-base-100),transparent)]
      "
    />
  );
};
