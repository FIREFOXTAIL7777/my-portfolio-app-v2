import { Mail } from 'lucide-react';

export { Mail } from 'lucide-react';

export const Contact = () => {
  return (
    <>
      <title>Contact</title>

      <div
        id="grid-wrapper"
        className="grid grid-cols-1 md:grid-cols-2 p-10 space-y-20 space-x-5 items-center justify-center"
      >
        <div id="intro" className="md:pr-30">
          <h1 className="text-5xl font-bold text-accent-content mb-18 ">
            Get in Touch
          </h1>

          <h3 className="text-3xl font-medium mb-13 ">
            I'd like to hear from you
          </h3>

          <p className="mb-8">
            If you want to inquire about something, maybe just to say hi or
            hello, feel free to message through this form
          </p>

          <div id="mail-link" className="flex space-x-2 mb-2">
            <Mail />
            <a href="mailto:johnlenardbusiness@gmail.com">
              <p>johnlenardbusiness@gmail.com</p>
            </a>
          </div>

          <div id="accounts" className="space-x-3">
            <a
              href="https://github.com/FIREFOXTAIL7777"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="devicon-github-original"></i>
            </a>
            <a
              href="https://www.facebook.com/john.lenard.adora.2025"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i class="devicon-facebook-plain"></i>
            </a>
            <a href="#">
              <i class="devicon-linkedin-plain"></i>
            </a>
          </div>
        </div>

        <div id="form-wrapper" className="w-full h-full">
          <form
            action=""
            onSubmit={(e) => {
              e.preventDefault();
              e.target.reset();
            }}
            className="flex flex-col space-y-5 border p-5"
          >
            <div className="space-y-5 md:space-x-3 md:flex">
              <input
                type="text"
                placeholder="First Name"
                required
                className="input w-full"
              />

              <input
                type="text"
                placeholder="Last Name"
                required
                className="input w-full"
              />
            </div>

            <input
              type="email"
              placeholder="Email"
              required
              className="input w-full"
            />

            <textarea
              className="textarea w-full h-50"
              placeholder="Bio"
              required
            ></textarea>

            <input type="submit" value="Submit" className="btn" />
          </form>
        </div>
      </div>
    </>
  );
};
