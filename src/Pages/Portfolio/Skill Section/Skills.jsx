import { Frontend } from './Frontend';
import { Backend } from './Backend';

export const Skills = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 items-start justify-center text-center p-10 space-y-10 lg:space-x-10 my-50 ">
      <div
        id="title-container"
        className="flex flex-col items-center justify-center text-center mb-40 lg:col-span-2"
      >
        <h1 className="col-span-1 text-4xl mb-1 ">Skills & Expertise</h1>
        <div className="w-30 h-1 bg-blue-800 "></div>
      </div>

      <Frontend />
      <Backend />
    </div>
  );
};
