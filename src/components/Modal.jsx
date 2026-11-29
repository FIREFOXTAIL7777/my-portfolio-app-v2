import { useRef } from 'react';

export const Modal = ({ video, id }) => {
  const videoRef = useRef(null);

  function handleReset() {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }

  return (
    <dialog id={id} className="modal ">
      <div className="bg-black backdrop-blur-xl border border-b-gray-400 flex items-center justify-center relative lg:w-max p-10 ">
        <form method="dialog" className="w-min">
          {/* if there is a button in form, it will close the modal */}
          <button
            onClick={handleReset}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>
        </form>
        <video
          ref={videoRef}
          id="video"
          autoPlay
          loop
          muted
          playsInline
          src={video}
          className="my-5 w-200 h-auto "
        ></video>
      </div>
    </dialog>
  );
};
