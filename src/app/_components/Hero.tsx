import { useUser } from "@clerk/nextjs";
import { Activity, ArrowDown, Bus, Globe, Globe2, Hotel, Landmark, Plane, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import HeroVideoDialog from "~/components/magicui/hero-video-dialog";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";

const suggestions: Array<{ title: string; icon: React.ReactNode }> = [
  { title: "Create new trip", icon: <Globe2 className="size-5 text-blue-500" /> },
  { title: "Inspire me where to go", icon: <Plane className="size-5 text-green-500" /> },
  { title: "Discover Hidden Gems", icon: <Landmark className="size-5 text-black hover:text-white" /> },
  { title: "Adventure Destination", icon: <Globe2 className="size-5 text-yellow-500" /> },
  { title: "Flights", icon: <Globe className="size-5 text-purple-500" /> },
  { title: "Trip Planner", icon: <Bus className="size-5 text-orange-500" /> },
  { title: "Hotels", icon: <Hotel className="size-5 text-gray-500" /> },
  { title: "Activities", icon: <Activity className="size-5 text-teal-500" /> },
];

const Hero = () => {
  const { user } = useUser();
  const router = useRouter();

  const onSend = () => {
    if (!user) {
      router.push("/sign-in");
      return;
    }
    router.push("/create-new-trip");
  };

  return (
    <div className="mt-24 flex flex-col items-center justify-center">
      {/* content */}
      <div className="flex- items-center justify-center space-y-6">
        <h1 className="text-xl text-center md:text-5xl font-bold">
          Hey, I&apos;m your personal <span className="text-primary capitalize">ai trip planner</span>
        </h1>
        <p className="text-lg font-normal block w-[70%] m-auto text-center">
          Tell me your travel plans and I&apos;ll help you organize your trip like: Flights, trip planner, Hotels,
          Activities, and more! - All in few seconds
        </p>
      </div>
      {/* Input box */}
      <div className="relative mt-10 w-full max-w-4xl h-28">
        <div className="h-full w-full border shadow rounded-2xl">
          <Textarea
            className="h-full  resize-none bg-transparent border-none focus-visible:ring-0 shadow-none p-4"
            placeholder="Type your travel plans here..."
          />
          <Button
            size={"icon"}
            className="absolute bottom-3 right-3 w-[30px] h-[30px] cursor-pointer hover:scale-105 transition-all duration-300"
            onClick={onSend}
          >
            <Send className="size-3" />
          </Button>
        </div>
      </div>
      {/* suggest list */}
      <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
        {suggestions.map((item, index) => (
          <Button
            key={index}
            variant="outline"
            className="flex items-center cursor-pointer text-sm gap-2 px-4 py-2 hover:bg-primary hover:text-white hover:scale-105 transition-all duration-300"
          >
            {item.icon}
            <span>{item.title}</span>
          </Button>
        ))}
      </div>
      {/* video section */}
      <div className="mt-25 w-full flex items-center justify-center flex-col space-y-10">
        <h2 className="flex gap-2">
          Not sure where to go ?<strong>See how it works</strong> <ArrowDown />
        </h2>
        <HeroVideoDialog
          className="w-full dark:hidden flex items-center justify-center"
          animationStyle="from-top"
          videoSrc="https://www.youtube.com/embed/04Kf_0kppPM?si=Riv5U6Edmo2F_Hkv"
          thumbnailSrc="/images/vietnam.png"
          thumbnailAlt="Welcome to Vietnam"
        />
      </div>
    </div>
  );
};

export { suggestions, Hero };
