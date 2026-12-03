import { Database } from 'lucide-react';
import { StarRating } from '@/components/ui/StarRating';
import { Card } from '@/components/ui/Card';

export const GameDev = () => {
  return (
    <div className="bg-accent/85 rounded-2xl  ">
      <div className="flex space-x-1 items-center justify-start w-full h-20 bg-accent-content rounded-t-2xl p-2 ">
        <Database className="text-secondary-content dark:text-base-100 w-8 h-auto " />
        <h1 className="text-base-content dark:text-base-100 text-2xl text-center py-1">
          Backend Development
        </h1>
      </div>

      <div
        id="skills-container"
        className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch justify-center justify-items-center p-6 "
      >
        <Card
          img={<i id="brand-icon" className="devicon-php-plain text-6xl"></i>}
          title={'PHP'}
          starRating={<StarRating defaultRating={0.5} />}
        />

        <Card
          img={
            <i
              id="brand-icon"
              className="devicon-nodejs-plain-wordmark text-6xl"
            ></i>
          }
          title={'Node.js'}
          starRating={<StarRating defaultRating={0.5} />}
        />
      </div>
    </div>
  );
};
