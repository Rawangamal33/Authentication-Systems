import { useEffect, useState } from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import useAuth from "../hooks/useAuth";
import { Outlet } from "react-router-dom";
import { OrbitProgress } from "react-loading-indicators";

const PersistLogin = () => {
  const [isLoading, setIsLoading] = useState(true);
  const refresh = useRefreshToken();
  const { auth, persist } = useAuth();
  useEffect(() => {
    const verifyRefreshToken = async () => {
      try {
        await refresh();
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };
    !auth?.accessToken && persist ? verifyRefreshToken() : setIsLoading(false);
  }, []);
  return (
    <div>
      {isLoading ? (
        <OrbitProgress
          variant="track-disc"
          color="#63bbbf"
          size="medium"
          text=""
          textColor=""
        />
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export default PersistLogin;
