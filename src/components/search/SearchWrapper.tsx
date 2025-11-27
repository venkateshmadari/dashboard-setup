import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { MdKeyboardCommandKey } from "react-icons/md";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchCommand from "./SearchCommand";

const SearchWrapper = () => {
  const [searchToggle, setSearchToggle] = useState<boolean>(false);
  const [os, setOs] = useState<"mac" | "windows" | "linux">("windows");

  useEffect(() => {
    const platform = navigator.platform.toLowerCase();
    if (platform.includes("mac")) {
      setOs("mac");
    } else if (platform.includes("win")) {
      setOs("windows");
    } else {
      setOs("linux");
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || (os === "mac" && e.metaKey)) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        setSearchToggle((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [os]);

  return (
    <>
      <div
        className="hidden md:block relative w-full max-w-sm cursor-pointer rounded-md z-[99999]"
        onClick={() => setSearchToggle(true)}
      >
        <Input
          placeholder="Search..."
          readOnly
          className="pr-16 cursor-pointer border-none dark:bg-black bg-white "
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-sm text-muted-foreground pointer-events-none">
          {os === "mac" ? (
            <>
              <MdKeyboardCommandKey size={16} />
              <span className="bg-muted px-1 py-0.5 rounded-sm text-xs">K</span>
            </>
          ) : (
            <>
              <span className="bg-muted px-1 py-0.5 rounded-sm text-xs">
                Ctrl
              </span>
              <span>+</span>
              <span className="bg-muted px-1 py-0.5 rounded-sm text-xs">K</span>
            </>
          )}
        </div>
      </div>
      <Button
        variant="outline"
        size="icon"
        className="md:hidden rounded-full cursor-pointer border-none"
        onClick={() => setSearchToggle(true)}
      >
        <Search className="h-5 w-5" />
      </Button>

      <SearchCommand open={searchToggle} setOpen={setSearchToggle} />
    </>
  );
};

export default SearchWrapper;
