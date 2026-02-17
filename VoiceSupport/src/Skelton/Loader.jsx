import React from "react";

const ScreenLoader = () => {
  return (
    <>
      <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-950">
        <div className="w-20 h-20 border-t-4 border-indigo-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 tracking-[0.4em] font-light uppercase">
          Waiting for Wall Submissions
        </p>
      </div>
    </>
  );
};

export default ScreenLoader;
