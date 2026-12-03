import { Database } from 'lucide-react';
import { StarRating } from '@/components/ui/StarRating';
import { Card } from '@/components/ui/Card';

export const Backend = () => {
  return (
    <div className="bg-base-300 rounded-2xl col-span-2 w-full border border-neutral/20 dark:border-neutral/50">
      <div className="flex space-x-2 items-center justify-start w-full h-20 p-2 border-b-2 border-secondary">
        <Database className="text-primary w-10 h-auto" />
        <h1 className="text-base-content text-lg text-center py-1">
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
