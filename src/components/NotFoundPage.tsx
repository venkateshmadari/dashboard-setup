import { useNavigate } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MdArrowOutward } from "react-icons/md";
import { AiFillHome } from "react-icons/ai";
import { IoIosArrowBack } from "react-icons/io";

const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    history.back();
  };
  return (
    <div className="flex items-center justify-center h-screen flex-col gap-4 relative overflow-hidden">
      <Badge className="rounded-full text-black" variant={"secondary"}>
        404
      </Badge>
      <h1 className="md:text-5xl text-3xl select-none">Oops! Page not found</h1>
      <p className="text-muted-foreground max-w-md text-center select-none">
        We couldn't find the page you're looking for. It might have been moved
        or doesn't exist anymore.
      </p>
      <div className="flex items-center space-x-2">
        <Button
          className="cursor-pointer text-white inline-flex items-center justify-center"
          variant={"outline"}
          onClick={handleGoBack}
        >
          <IoIosArrowBack />
          Go back
        </Button>
        <Button
          className="cursor-pointer text-white inline-flex items-center justify-center"
          onClick={handleGoHome}
        >
          <AiFillHome />
          Back to homepage
        </Button>
      </div>

      <h1 className="font-extrabold text-[220px] absolute -bottom-12 uppercase dark:text-neutral-900 text-slate-50 select-none">
        Page not found
      </h1>
    </div>
  );
};

export default NotFoundPage;
