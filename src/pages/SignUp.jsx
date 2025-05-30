import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../contexts/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { FcGoogle } from "react-icons/fc";

const SignUp = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [passwordError, setPasswordError] = useState("");
   const location = useLocation();
  const navigate = useNavigate();
  console.log(createUser);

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
        console.log(error);
        toast.error("Login failed: " + error.message);
      });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;
    if (/[A-Z]/.test(password)) {
      setPasswordError("Password must include an uppercase letter");
    }
    if (/[a-z]/.test(password)) {
      setPasswordError("Password must include an lowercase letter");
    }
    if (password.length >= 6) {
      setPasswordError("Password must be at least 6 characters long.");
    } else {
      setPasswordError("");
    }
    console.log({ name, email, photo, password });
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, email: email, photoURL: photo })
          .then(() => {
            setUser({
              ...user,
              displayName: name,
              email: email,
              photoURL: photo,
            });
            navigate("/");
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });

        toast.success("Sign Up Successfull!");
      })

      .catch((error) => {
        // console.error(error);
        toast.error("Sign Up failed: " + error.message);
      });
  };

  return (
    <div>
      <div>
        <Header></Header>
      </div>
      <ToastContainer />
      <div className="flex justify-center items-center min-h-screen">
        <div className="card  w-full max-w-sm shrink-0 shadow-2xl py-5">
          <h1 className="font-semibold text-2xl text-center">
            Sign Up to your Account
          </h1>
          <form onSubmit={handleSignUp} className="card-body">
            <fieldset className="fieldset">
              {/* name  */}
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input"
                required
                placeholder="Your Name"
              />
              {/* email  */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                required
                placeholder="Your Email"
              />
              {/* photo url  */}
              <label className="label">Photo URL</label>
              <input
                type="text"
                name="photo"
                className="input"
                required
                placeholder="Your Photo"
              />
              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                required
                name="password"
                placeholder="Your Password"
              />
              {passwordError && (
                <p className="text-red-400 text-xs">{passwordError}</p>
              )}
              <button type="submit" className="btn btn-neutral mt-4">
                {" "}
                Sign Up
              </button>
              <button
                onClick={handleGoogleSignIn}
                type="button"
                className="btn bg-[#A7D477] mt-4"
              >
                {" "}
                <FcGoogle size={24} /> Sign Up with Google
              </button>

              <p className="font-semibold pt-5">
                Already Have An Account ?{" "}
                <Link className=" font-extrabold" to="/login">
                  Login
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

export default SignUp;
