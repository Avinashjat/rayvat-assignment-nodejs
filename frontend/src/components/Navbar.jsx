import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logoutHandler = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-red-400 text-white p-4 ">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Event Booking</h1>

        <div className="flex gap-4">
          <Link to="/">Events</Link>

          {token && <Link to="/create-event">Create Event</Link>}

          {!token ? (
            <>
              <Link to="/login">Login</Link>

              <Link to="/register">Register</Link>
            </>
          ) : (
            <button onClick={logoutHandler}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
