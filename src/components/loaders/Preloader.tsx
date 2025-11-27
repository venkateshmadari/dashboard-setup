const Preloader = () => {
  return (
    <div className="flex justify-center min-h-screen flex-col z-50 items-center">
      <div
        className="
        w-12 
        h-12 
        border-4 
        border-primary
        rounded-full 
        animate-[scale_1.035s_infinite_linear]
      "
      ></div>
      <p className="mt-1 text-primary font-semibold text-lg">Loading...</p>
    </div>
  );
};

export default Preloader;
