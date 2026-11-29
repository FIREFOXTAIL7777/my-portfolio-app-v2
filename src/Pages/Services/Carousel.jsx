import { Card } from './Card';

export const Carousel = () => {
  return (
    <div className="flex items-center justify-center">
      <div id="Services" className="carousel  w-120">
        <div id="slide1" className="carousel-item relative w-min mx-10 px-10">
          <Card />

          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
          </div>

          <div className="absolute right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        <div id="slide2" className="carousel-item relative w-min mx-10 px-10">
          <Card />

          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
          </div>

          <div className="absolute right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        <div id="slide3" className="carousel-item relative w-min mx-10 px-10">
          <Card />

          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
          </div>

          <div className="absolute right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
