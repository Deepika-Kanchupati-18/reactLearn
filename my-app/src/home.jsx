import { useContext } from 'react';
import { AuthContext } from './services/context/AuthContext.jsx';

export function Home() {
  const { user, loggedIn, setUser, setLoggedIn } = useContext(AuthContext);

  return (
    <>
      <h1>Home Page</h1>
      <h2>User: {user ? user : "No user logged in"}</h2>
      <h2>Status: {loggedIn ? "Logged In" : "Logged Out"}</h2>

      <button
        onClick={() => {
          setUser("Deepika");
          setLoggedIn(true);
        }}
      >
        Login
      </button>

      <button
        onClick={() => {
          setUser(null);
          setLoggedIn(false);
        }}
      >
        Logout
      </button>
    </>
  );
}