import { createContext } from "react";

interface UserDetails {
  email: string;
  imageUrl: string;
  fullname: string;
}

interface UserDetailContextType {
  userDetails: UserDetails | undefined;
  setUserDetails: (userDetails: UserDetails | undefined) => void;
}

const UserDetailContext = createContext<UserDetailContextType | undefined>(undefined);

export default UserDetailContext;
