import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { searchItems } from "./search-items";

const SearchCommand = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) => {
  if (!open) return null;
  const navigate = useNavigate();

  const suggestions = searchItems.slice(0, 3);

  const allPages = searchItems.filter(
    (item) => !suggestions.some((s) => s.href === item.href)
  );

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages..." />
      <CommandList className="scrollbar-hide">
        <CommandEmpty>No results found.</CommandEmpty>

        {/* Suggestions Section */}
        <CommandGroup heading="Suggestions">
          {suggestions.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => {
                setOpen(false);
                navigate(item.href);
              }}
              className="cursor-pointer flex items-center gap-2"
            >
              {item.icon && <item.icon className="w-4 h-4 text-secondary" />}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="All Pages">
          {allPages.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => {
                setOpen(false);
                navigate(item.href);
              }}
              className="cursor-pointer flex items-center gap-2"
            >
              {item.icon && <item.icon className="w-4 h-4 text-secondary" />}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default SearchCommand;
