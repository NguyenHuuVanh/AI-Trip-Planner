import React from "react";

interface GroupSizeUiProps {
  onSelectedOption: (option: string) => void;
}

export const SelectTravelesList = [
  {
    id: 1,
    title: "Just Me",
    desc: "A sole traveles in exploration",
    icon: "🧭",
    people: "1",
  },
  {
    id: 2,
    title: "A Couple",
    desc: "Two traveles in tandem",
    icon: "🥂",
    people: "2 People",
  },
  {
    id: 3,
    title: "Family",
    desc: "A group of fun loving adv",
    icon: "🏡",
    people: "3 to 5 People",
  },
  {
    id: 4,
    title: "Friends",
    desc: "A bunch of thrill-seekes",
    icon: "🛶",
    people: "5 to 10 People",
  },
];

const GroupSizeUi = ({ onSelectedOption }: GroupSizeUiProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
      {SelectTravelesList.map((item, index) => (
        <div key={index} className="flex flex-col p-3 border rounded-2xl bg-white hover:border-primary cursor-pointer"
        onClick={() => {
        onSelectedOption(item.title+":"+item.people)
        }}
        >
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <span>{item.icon}</span>
          <span>{item.people}</span> 
        </div>
      ))}
    </div>
  );
};

export default GroupSizeUi;
