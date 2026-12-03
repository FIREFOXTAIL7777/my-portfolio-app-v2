import './Home.css';

export const Hero = () => {
  return (
    <div id="Hero" className="hero bg-base-200 min-h-screen">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Hello there</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <div className="aura aura-dual aura-xl ">
            <button className="btn btn-wide btn-soft bg-neutral border-none text-neutral-content ">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
