import { NavLink } from "react-router";
import { AuthContext } from "../../Contexts/AuthContext";
import { use } from "react";

const Navbar = () => {
  const { user,logOutUser } = use(AuthContext);
  // console.log(user)

  const handleLogOut = () => {

    logOutUser()
    .then(result => {
      console.log(result)
    })
    .then(error => {
      console.log(error)
    })

    console.log('hello logOut')
  }


  const links = (
    <>
      <li>
        <NavLink to="/" className="text-secondary font-medium text-[16px]">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/allproducts"
          className="text-secondary font-medium text-[16px]"
        >
          All Products{" "}
        </NavLink>
      </li>
      {
        user && 
        <> 
        <li>
        <NavLink
          to="/myproducts"
          className="text-secondary font-medium text-[16px]"
        >
          My Products
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/mybids"
          className="text-secondary font-medium text-[16px]"
        >
          My Bids
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/createproduct"
          className="text-secondary font-medium text-[16px]"
        >
          Create Product
        </NavLink>
      </li>
        </>
      }
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <NavLink className="text-[32px] font-bold text-secondary">
          Smart
          <span className="my-text">Deals</span>
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className=" menu-horizontal px-1 flex gap-6">{links}</ul>
      </div>
      <div className="w-160 text-end">
        <div className=""></div>
      {
        user ? 
        <div className="flex justify-end items-center gap-5">
          <h2 className="">{user ?.email}</h2>
        <button
          onClick={handleLogOut}
          className="btn border-primary my-text text-white font-semibold">
          LogOut
        </button> 
        </div> :
        <div className="navbar-end gap-4">
        <NavLink
          to="login"
          className="btn border-primary my-text text-white font-semibold">
          Login
        </NavLink>
        <NavLink
          to="register"
          className="btn border-primary my-bg text-white font-semibold">
          Register
        </NavLink>
      </div>
      }
      </div>
    </div>
  );
};

export default Navbar;
