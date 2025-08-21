"use client";

import { SignInButton, useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "~/components/ui/button";

const Header = () => {
  const { user } = useUser();
  const menuOptions: Array<{ name: string; path: string }> = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact us", path: "/contact" },
    { name: "Services", path: "/services" },
  ];
  return (
    <div className="flex items-center justify-between p-4">
      {/* logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <Image src={"./logo.svg"} alt="Logo" width={30} height={30} />
        <h2 className="capitalize text-2xl font-bold">ai trip planner</h2>
      </div>
      {/* menu options */}
      <div className="flex items-center justify-center gap-10">
        {menuOptions.map((options, index) => {
          return (
            <Link
              href={options.path}
              key={index}
              className="mx-2 text-lg font-semibold hover:text-primary transition-all duration-250 hover:scale-105"
            >
              {options.name}
            </Link>
          );
        })}
      </div>
      {/* get started button */}
      {user ? (
        <Link href={"/create-new-trip"}>
          <Button className="cursor-pointer hover:transition-all hover:duration-300 hover:scale-105">
            Create new trip
          </Button>
        </Link>
      ) : (
        <SignInButton mode="modal">
          <Button className="cursor-pointer hover:transition-all hover:duration-300 hover:scale-105">
            Get started
          </Button>
        </SignInButton>
      )}
    </div>
  );
};

export default Header;
