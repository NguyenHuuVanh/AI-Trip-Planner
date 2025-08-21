"use client";
import React, { useContext, useEffect, useState } from "react";
import Header from "./_components/Header";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import UserDetailContext from "../../context/UserDetailContext";


const Provider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const CreateUserMutation = useMutation(api.user.CreateNewUser);
  const { user } = useUser();

  interface UserDetails {
    email: string;
    imageUrl: string;
    fullname: string;
  }
  const [userDetails, setUserDetails] = useState<UserDetails | undefined>();

  useEffect(() => {
    user && CreateNewUser();
  }, [user]);

  const CreateNewUser = async () => {
    if (user) {
      const result = await CreateUserMutation({
        email: user?.primaryEmailAddress?.emailAddress ?? "",
        imageUrl: user?.imageUrl ?? "",
        name: user?.fullName ?? "",
      });
      setUserDetails({
        email: result.email,
        imageUrl: result.imageUrl,
        fullname: result.name,
      });
    }
  };
  return (
    <UserDetailContext.Provider value={{ userDetails, setUserDetails }}>
      <div>
        <Header />
        {children}
      </div>
    </UserDetailContext.Provider>
  );
};

export default Provider;

export const useUserDetail = ()=>{
  return useContext(UserDetailContext);
}
