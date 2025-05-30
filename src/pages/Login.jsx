import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../contexts/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const [error, setError] = useState("");
  const { logIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  console.log(location);

  const provider = new GoogleAuthProvider();

  const handleGoogleSignIn = () => {
    console.log("Google sign in clicked");

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log(result);
        toast.success("Login Successfull!");
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        toast.error("Login failed: " + error.message);
        setError(errorCode);
      });
  };

  const handleLogIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

    logIn(email, password)
      .then((result) => {
        const user = result.user;
        // setUser(user)
        console.log(user);
        toast.success("Login Successfull!");
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        // const errorMessage = error.message;
        // console.error(error);

        toast.error("Login failed: " + error.message);
        setError(errorCode);
      });
  };
  return (
    <div>
      <div>
        <Header></Header>
      </div>
      <ToastContainer />
      <div className="flex justify-center items-center min-h-screen">
        <div className="card w-full max-w-sm shrink-0 shadow-2xl py-5">
          <h1 className="font-semibold text-2xl text-center">
            Login to your Account
          </h1>
          <form onSubmit={handleLogIn} className="card-body">
            <fieldset className="fieldset">
              {/* email  */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                required
                className="input"
                placeholder="Email"
              />
              {/* password  */}
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                required
                className="input"
                placeholder="Password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              {error && <p className="text-red-400 text-xs">{error}</p>}
              <button type="submit" className="btn btn-neutral mt-4">
                Login
              </button>
              <button
                onClick={handleGoogleSignIn}
                type="button"
                className="btn bg-[#A7D477] mt-4"
              >
                {" "}
                <FcGoogle size={24} /> Login In with Google
              </button>
              <p className="font-semibold pt-5">
                Don't Have An Account ?{" "}
                <Link className=" font-extrabold" to="/signUp">
                  SignUp
                </Link>{" "}
              </p>
            </fieldset>
          </form>
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Login;
