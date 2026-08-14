import { Link,useNavigate,useLocation } from "react-router";
import { use } from 'react'
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from '../../Contexts/AuthContext'


const Login = () => {

    const { signInWIthGoogle,signInUser,setUser } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = (e) => {
      e.preventDefault();

    //   const name = e.target.name.value;
      const email = e.target.email.value;
    //   const imageURL = e.target.image.value;
      const password = e.target.password.value;

      signInUser(email, password)
      .then(result => {
        console.log(result);
        setUser(result.user);
        navigate(`${location.state ? location.state : '/'}`)
      })
      .catch(error => {
        console.log(error)
      })

      console.log({email, name})


    }


    const handleGoogleLogin = () => {
        signInWIthGoogle()
        .then(result => {
            console.log(result.user);
            // navigate(`${location.state ? location.state : '/'}`)
            // navigate('/')
            const redirectTo = location.state?.from || '/';

            navigate(redirectTo, { replace: true });
        })
        .then(error => {
            console.log(error);
        });
    }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-100 p-8">
        <h1 className="text-[42px] font-bold text-center text-[#13294B]">
          Login Now!
        </h1>

        <p className="text-center text-[15px] text-gray-600 mt-2 mb-8">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#9C5AF7] font-semibold hover:underline"
          >
            Register Now
          </Link>
        </p>

        <form 
        onSubmit= {handleSubmit}
        className="space-y-5">
          <div>
            <label className="block text-[14px] font-medium text-[#374151] mb-2">
              Email
            </label>
            <input
              type="email"
              name = "email"
              placeholder="Your Email "
              className="input input-bordered w-full h-12 rounded border-gray-200 focus:outline-none focus:border-[#7C3AED]"
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#374151] mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="**************"
              className="input input-bordered w-full h-12 rounded border-gray-200 focus:outline-none focus:border-[#7C3AED]"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded bg-gradient-to-r from-[#6B35E8] to-[#A15CF8] text-white font-semibold hover:opacity-95 transition">
            Login
          </button>
        </form>

        <div className="flex items-center my-7">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-4 text-[#111827] font-semibold">OR</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        <button
        onClick={handleGoogleLogin}
        className="btn w-full h-12 bg-white border border-gray-200 text-[#1F2937] hover:bg-gray-50 normal-case text-[15px] font-semibold rounded">
          <FcGoogle className="text-xl" />
          Sign Up With Google
        </button>
      </div>
    </div>
  );
};

export default Login;
