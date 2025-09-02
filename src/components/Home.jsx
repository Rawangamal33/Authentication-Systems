import { NavLink } from "react-router-dom";
import useLogout from "../hooks/useLogout";

const Home = () => {
  const logout = useLogout();
  return (
    <section>
      <h1>Home</h1>
      <br />
      <p>You are logged in!</p>
      <br />
      <NavLink to="/editor">Go to Editor page</NavLink>
      <br />

      <NavLink to="/admin">Go to the Admin page</NavLink>

      <br />
      <NavLink to="/lounge">Go to the Lounge</NavLink>
      <br />
      <NavLink to="/linkpage">Go to the link page</NavLink>
      <div className="flexGrow">
        <button onClick={logout}>Sign Out</button>
      </div>
    </section>
  );
};

export default Home;
