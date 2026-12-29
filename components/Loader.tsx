const Loader = () => {
  return (
    <div>
      <div className="flex items-center space-x-2">
        <div
          className="w-4 h-4 bg-black/30 rounded-full animate-bounce"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="w-4 h-4 bg-black/30 rounded-full animate-bounce"
          style={{ animationDelay: ".3s" }}
        ></div>
        <div
          className="w-4 h-4 bg-black/30 rounded-full animate-bounce"
          style={{ animationDelay: ".6s" }}
        ></div>
      </div>
    </div>
  );
};

export default Loader;
