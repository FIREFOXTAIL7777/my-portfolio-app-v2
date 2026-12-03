import { Card } from '@/Pages/Portfolio/Services/Card';
import PlatformerImage from '../assets/Platformer_Demo.png';
import WebImage from '../assets/Web Dev.png';
import WhackamoleImage from '../assets/whack-a-mole.png';

export const Carousel = () => {
  return (
    <div className="flex items-center justify-center py-20 bg-base-200">
      <div id="Services" className="carousel w-93 md:w-102 py-10">
        <div id="slide1" className="carousel-item relative w-min mx-10 px-11">
          <Card
            image={PlatformerImage}
            altDescription={'Platformer Game Image'}
            href={'PlatformerVideo'}
          />

          <div className="absolute left-2 right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide3" className="btn btn-circle border border-neutral/50 bg-base-200 hover:bg-base-300">
              ❮
            </a>
          </div>

          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide2" className="btn btn-circle border border-neutral/50 bg-base-200 hover:bg-base-300">
              ❯
            </a>
          </div>
        </div>

        <div id="slide2" className="carousel-item relative w-min mx-10 px-10">
          <Card
            image={WebImage}
            altDescription={'Web Image'}
            href={'WebVideo'}
          />

          <div className="absolute left-2 right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide1" className="btn btn-circle border border-neutral/50 bg-base-200 hover:bg-base-300">
              ❮
            </a>
          </div>

          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide3" className="btn btn-circle border border-neutral/50 bg-base-200 hover:bg-base-300">
              ❯
            </a>
          </div>
        </div>

        <div id="slide3" className="carousel-item relative w-min mx-10 px-10">
          <Card
            image={WhackamoleImage}
            altDescription={'Whack A Mole Game Image'}
            href={'WhackamoleVideo'}
          />

          <div className="absolute left-2 right-5 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide2" className="btn btn-circle border border-neutral/50 bg-base-200 hover:bg-base-300">
              ❮
            </a>
          </div>

          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 transform justify-between w-min">
            <a href="#slide1" className="btn btn-circle border border-neutral/50 bg-base-200 hover:bg-base-300">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
