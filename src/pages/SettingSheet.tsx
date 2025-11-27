import { ModeToggle } from "@/components/theme/mode-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaCircleUser, FaRegCircleUser } from "react-icons/fa6";
import { MdOutlineLightMode, MdPhone } from "react-icons/md";
import {
  CheckIcon,
  CreditCardIcon,
  InfoIcon,
  MailIcon,
  SearchIcon,
  StarIcon,
} from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { RiUserFill } from "react-icons/ri";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import InlineLoader from "@/components/loaders/InlineLoader";
import ErrorBlock from "@/components/ErrorBlock";

// Define the form data type
type FormData = {
  fullname: string;
  email: string;
  phoneNumber: string;
};

const SettingSheet = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
}) => {
  if (!open) return;
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const { updateUser } = useAuth();

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    try {
      updateUser({
        email: data.email,
        fullName: data.fullname,
        phoneNumber: data.phoneNumber,
      });
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;
      setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[400px] sm:w-[540px] flex flex-col dark:border-gray-700"
      >
        <SheetHeader>
          <SheetTitle className="lg:text-xl">Settings</SheetTitle>
          <SheetDescription className="font-medium">
            Edit your personal information
          </SheetDescription>
        </SheetHeader>

        <div className="px-4">
          <div className="border dark:border-gray-700 rounded-lg p-2 divide-y dark:divide-gray-700  dark:bg-muted bg-muted/80">
            <p className="tracking-wide pt-1 pb-2 flex items-center gap-2 text-primary ">
              <MdOutlineLightMode size={20} /> Select mode
            </p>
            <div className="pt-2 flex items-center justify-between">
              <p className="text-sm ">Change mode</p>
              <ModeToggle />
            </div>
          </div>
        </div>

        <div className="px-4">
          <div className="border dark:border-gray-700 rounded-lg p-2 divide-y dark:divide-gray-700  dark:bg-muted bg-muted/80">
            <p className="tracking-wide pt-1 pb-2 flex items-center gap-2 text-primary ">
              <FaRegCircleUser size={18} /> Personal Information
            </p>
            <div className="pt-2 flex items-center justify-between">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid w-full max-w-sm gap-3"
              >
                {/* Fullname Field */}
                <InputGroup>
                  <InputGroupInput
                    placeholder="Fullname"
                    {...register("fullname", {
                      required: "Fullname is required",
                      minLength: {
                        value: 2,
                        message: "Fullname must be at least 2 characters",
                      },
                    })}
                  />
                  <InputGroupAddon>
                    <RiUserFill />
                  </InputGroupAddon>
                </InputGroup>
                {errors.fullname && (
                  <p className="text-red-500 text-sm">
                    {errors.fullname.message}
                  </p>
                )}

                {/* Email Field */}
                <InputGroup>
                  <InputGroupInput
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                </InputGroup>
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}

                {/* phonenumber  */}
                <InputGroup>
                  <InputGroupInput
                    type="number"
                    placeholder="Enter your phonenumber"
                    {...register("phoneNumber", {
                      required: false,
                      maxLength: {
                        value: 10,
                        message: "phone number must be 10 digits",
                      },
                      minLength: {
                        value: 10,
                        message: "phone number must be 10 digits",
                      },
                    })}
                  />
                  <InputGroupAddon>
                    <MdPhone />
                  </InputGroupAddon>
                </InputGroup>
                {errors.phoneNumber && (
                  <p className="text-red-500 text-sm">
                    {errors.phoneNumber.message}
                  </p>
                )}
                {error && <ErrorBlock error={error} />}
                <Button
                  type="submit"
                  className="cursor-pointer w-full text-white"
                  disabled={loading}
                >
                  {loading ? <InlineLoader /> : "Update"}
                </Button>
              </form>
            </div>
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Close
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default SettingSheet;
