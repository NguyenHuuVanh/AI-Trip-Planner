import React from "react";

export const SelectBudgetOptions = [
  {
    id: 1,
    title: "Cheap",
    desc: "Stay conscious of costs",
    icon: "💵",
    color: "bg-green-100 text-green-600",
  },
  {
    id: 2,
    title: "Moderate",
    desc: "Keep cost on the average side",
    icon: "💰",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 3,
    title: "Luxury",
    desc: "Don't worry about cost",
    icon: "💸",
    color: "bg-purple-100 text-purple-600",
  },
];

const BudgetUi = ({ onSelectedOption }: { onSelectedOption: (value: string) => void }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
      {SelectBudgetOptions.map((option) => (
        <div
          key={option.id}
          className={`flex  items-start p-2 ${option.color} border hover:border-primary cursor-pointer transition-all rounded-lg p-4`}
          onClick={() => {
            onSelectedOption(option.title + ": " + option.desc);
          }}
        >
          <span className="mr-2">{option.icon}</span>
          <div>
            <h4 className="font-semibold">{option.title}</h4>
            <p className="text-sm">{option.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BudgetUi;
