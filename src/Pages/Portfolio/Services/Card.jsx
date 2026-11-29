export const Card = ({ image, altDescription, href }) => {
  return (
    <div>
      <a
        onClick={() => document.getElementById(href).showModal()}
        className="hover-3d cursor-pointer "
      >
        {/* content */}
        <div className="card w-70 md:w-80 bg-black text-white">
          <img src={image} alt={altDescription} />
        </div>

        {/* 8 empty divs needed for the 3D effect */}
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </a>
    </div>
  );
};
