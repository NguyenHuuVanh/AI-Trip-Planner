import { Minus, Plus } from "lucide-react";
import React, { useState } from "react";
import { Button } from "~/components/ui/button";

const SelectDayUi = ({ onSelectedOption }:{ onSelectedOption: (days: string) => void }) => {
    const [days, setDays] = useState(1);
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white mt-4 rounded-2xl mb-2">
      <h2 className="font-bold text-xl">How many days do you want to travel?</h2>
      <div className="flex items-center mt-4">
        <button className="p-2 border rounded-xl font-semibold cursor-pointer hover:border-gray-400 hover:bg-gray-100 transition-all duration-300" onClick={() => setDays((prev) => Math.max(prev - 1, 1))}>
          {<Minus className="h-8 w-8" />}
        </button>
        <div className="px-6 font-bold text-3xl">{`${days} ${days > 1 ? "Days" : "Day"}`}</div>
        <button className="p-2 border rounded-xl font-semibold cursor-pointer hover:border-gray-400 hover:bg-gray-100 transition-all duration-300" onClick={() => setDays((prev) => prev + 1)}>
          {<Plus className="h-8 w-8" />}
        </button>
      </div>
      <Button className="mt-4 cursor-pointer" onClick={() => onSelectedOption(`${days} ${days > 1 ? "Days" : "Day"}`)}>Confirm</Button>
      </div>
  );
};

export default SelectDayUi;
