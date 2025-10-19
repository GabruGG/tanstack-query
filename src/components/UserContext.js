import { createContext } from "react";

export const UserContext = createContext({
  name: "Default Name",
  city: "Default City",
  role: "Default Role"
})
