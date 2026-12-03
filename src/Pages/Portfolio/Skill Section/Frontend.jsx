import { SquareCode } from 'lucide-react';
import { StarRating } from '@/components/ui/StarRating';
import { Card } from '@/components/ui/Card';

export const Frontend = () => {
  return (
    <div className="bg-base-300 rounded-2xl col-span-2 w-full border border-neutral/20 dark:border-neutral/50">
      <div className="flex space-x-2 items-center justify-start w-full h-20 p-2 border-b-2 border-secondary">
        <SquareCode className="text-primary  w-10 h-auto " />
        <h1 className="text-base-content text-lg text-center py-1">
          Frontend Development
        </h1>
      </div>

      <div
        id="skills-container"
        className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 items-stretch justify-center justify-items-center p-6 "
      >
        <Card
          img={
            <i
              id="brand-icon"
              className="devicon-html5-plain-wordmark colored text-4xl leading-none"
            ></i>
          }
          title={'HTML5'}
          starRating={<StarRating defaultRating={4.5} />}
        />

        <Card
          img={
            <i
              id="brand-icon"
              className="devicon-css-plain colored text-4xl w-min"
            ></i>
          }
          title={'CSS3'}
          starRating={<StarRating defaultRating={4} />}
        />

        <Card
          img={
            <i
              id="brand-icon"
              className="devicon-javascript-plain colored text-4xl w-min"
            ></i>
          }
          title={'Javascript'}
          starRating={<StarRating defaultRating={3} />}
        />

        <Card
          img={
            <i
              id="brand-icon"
              className="devicon-tailwindcss-original colored text-4xl w-min"
            ></i>
          }
          title={'Tailwind CSS'}
          starRating={<StarRating defaultRating={3.5} />}
        />

        <Card
          img={
            <i
              id="brand-icon"
              className="devicon-react-original colored text-4xl w-min"
            ></i>
          }
          title={'React'}
          starRating={<StarRating defaultRating={4} />}
        />
      </div>
    </div>
  );
};
