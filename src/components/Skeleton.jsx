export const Skeleton = ({ className }) => {
  return (
    <div className={className}>
      <div className="bg-base-300 h-full w-full px-5 space-y-2 flex flex-col justify-center">
        <div className="skeleton bg-base-200 h-4 w-[50%] "></div>
        <div className="skeleton bg-base-200 h-4 w-full "></div>
        <div className="skeleton bg-base-200 h-4 w-full "></div>
        <div className="skeleton bg-base-200 h-4 w-full "></div>

        <div className="skeleton bg-base-200 h-8 w-[30%] self-end mt-3 "></div>
      </div>
    </div>
  );
};
