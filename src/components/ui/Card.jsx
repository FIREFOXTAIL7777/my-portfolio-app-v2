export const Card = ({ img, title, starRating }) => {
  return (
    <div className="card card-side bg-base-100 shadow-sm dark:rounded-2xl transition-all duration-200 hover:shadow-2xl hover:-translate-y-0.5 w-full pl-3 ">
      <figure className="w-20">{img}</figure>
      <div className="card-body">
        <h2 className="card-title text-neutral text-sm">{title}</h2>
        {starRating}
      </div>
    </div>
  );
};
