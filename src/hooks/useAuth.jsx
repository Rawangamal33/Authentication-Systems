import { useContext, useDebugValue } from "react";
import AuthContext from "../context/AuthProvider";

const useAuth = () => {
  //use debugValue hook only used with custom hooks
  //normally it takes a single value, but it can also accept a second parameter—a formatting function—to format or compute the displayed value.

  //value: The value you want to display in React DevTools.
  //formatFn: A function that formats or transforms the value before displaying it (only runs when the hook is inspected in DevTools).
  const { auth } = useContext(AuthContext);
  useDebugValue(auth, (auth) => (auth?.user ? "Logged In" : "Logged Out"));
  return useContext(AuthContext);
};

export default useAuth;
