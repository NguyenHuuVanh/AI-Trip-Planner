import React from "react";
import { Button } from "~/components/ui/button";
import { suggestions } from "./Hero";

interface EmptyBoxStateProps {
  onSelectSuggestion: (title: string) => void;
}

const EmptyBoxState = ({ onSelectSuggestion }: EmptyBoxStateProps) => {
  return (
    <div>
      <div className="">
        <h2 className="text-bold font-bold text-4xl text-center tracking-wide">
          Start planning new <strong className="text-primary">Trip</strong> using AI
        </h2>
        <p className="text-center mt-3 font-bold text-gray-600">
          Discover amazing destinations and create your perfect itinerary with the help of our AI. Try asking about a
          specific location or activity!
        </p>
      </div>

      <div className="mt-10 h-full grid grid-cols-2 grid-rows-4 gap-y-6 gap-x-6 flex-wrap w-full">
        {suggestions.map((item, index) => (
          <Button
            key={index}
            onClick={() => onSelectSuggestion(item.title)}
            variant="outline"
            className="flex w-full items-center cursor-pointer text-sm gap-2 px-4 py-10 hover:bg-primary hover:text-white hover:scale-105 transition-all duration-300"
          >
            {item.icon}
            <span>{item.title}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default EmptyBoxState;
