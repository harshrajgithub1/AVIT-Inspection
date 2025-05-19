"use client";

import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import IndividualSignUp from "../../sign-up/individual/page";
import API_URL from "@/app/services/apiConfig";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";


export default function Individual({ logInModal, onClose, onLoginSuccess }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessSignUp, setBusinessSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [individualSignUp, setIndividualSignUp] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/users/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("HTTP Status:", response.status, data);
        throw new Error(data.message || "Login failed");
      }

      if (data?.data?.access) {
        sessionStorage.setItem("access_token", data?.data?.access);
        toast.success("Login Successful");
        onLoginSuccess();
        setTimeout(() => {
          onClose();
          router.push("/");
        }, 2000);
      } else {
        console.error("Access token missing in response:", data);
        throw new Error("Access token not received from API");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Login failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     
      <Modal
        open={logInModal}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px]",
        }}

        
      >
        <div className="flex flex-col md:flex-row gap-3">
          <div className="hidden md:!inline-block">
            <Image
              src="/assets/img/Loginimg.png"
              alt="Frame 1171"
              width={280}
              height={483}
              className="rounded-[10px]"
            />
          </div>

          <div className="inline-block md:hidden">
            <Image
             src="/assets/img/mobileimg.png"
              alt="Frame 1171"
              width={280}
              height={483}
              className="rounded-[10px] w-full h-auto"
            />
          </div>

          <div className="px-6 md:px-20 py-6 md:py-10 bg-[url('/assets/img/Framecont.png')] bg-cover bg-center  rounded-[10px]">
            <div className="mb-6">
              <span className="font-bold text-[16px] sm:text-[32px] text-white">Individual Login</span>
              <p className="font-normal text-[12px] sm:text-[20px] whitespace-nowrap overflow-x-auto text-white">
                Don’t have an account?{" "}
                <span
                  className="underline cursor-pointer text-white"
                  onClick={() => {
                    setIndividualSignUp(true);
                  }}
                >
                  Sign Up
                </span>
              </p>
            </div>
            <form onSubmit={handleLogin}>
              <div className="flex flex-col gap-3 mb-4">
                <label htmlFor="name "
                className="font-medium text-[12px] sm:text-[16px]"
                >Username</label>
                
                  <input
                    type="text"
                    id="name"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className=" font-gotham-book w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80  shadow-[0px_1px_1px_0px_#00000040] sm:h-[42px] h-[32px]"
                    style={{ fontWeight: 'normal' }}
                    required
                  />
                
              </div>
              <div className="flex flex-col gap-3 mb-8">
                <label htmlFor="name"
                 className="font-medium text-[12px] sm:text-[16px]"
                >Password</label>
               
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-black font-normal normal-case outline-none rounded-[5px] border border-white bg-white/50 p-2 bg-opacity-80  shadow-[0px_1px_1px_0px_#00000040] sm:h-[42px] h-[32px]"
                    required
                  />
                
              </div>
              <button className="w-full rounded-[10px] bg-white border border-white shadow-[0px_2px_2px_0px_#00000040] px-5  font-medium text-[#625F5F] sm:text-[20px] ">
                Login
              </button>
            </form>
          </div>
        </div>
      </Modal>

      <IndividualSignUp
        individualSignUp={individualSignUp}
        onClose={() => setIndividualSignUp(false)}
      />
    </>
  );
}








// "use client";

// import "react-responsive-modal/styles.css";
// import { Modal } from "react-responsive-modal";
// import Image from "next/image";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import API_URL from "@/app/services/apiConfig";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export default function AuthModal({ logInModal, onClose, onLoginSuccess, loginType }) {
//   console.log("loginType:-", loginType);
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // ✅ API dynamically change hoga based on loginType
//       const API_ENDPOINT = loginType === "business" ? "/business/login/" : "/users/login/";
      
//       const response = await fetch(`${API_URL}${API_ENDPOINT}`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Login failed");
//       }

//       if (data?.data?.access) {
//         sessionStorage.setItem("access_token", data?.data?.access);
//         toast.success("Login Successful");
//         onLoginSuccess();
//         setTimeout(() => {
//           onClose();
//           router.push(loginType === "business" ? "/dashboard-business" : "/dashboard-individual");
//         }, 2000);
//       } else {
//         throw new Error("Access token not received from API");
//       }
//     } catch (err) {
//       toast.error("Login failed: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Modal open={logInModal} onClose={onClose} center classNames={{ modal: "rounded-[20px]" }}>
//         <div className="flex flex-col md:flex-row gap-3">
//           {/* Image for Desktop */}
//           <div className="hidden md:!inline-block">
//             <Image
//               src="/assets/img/Frame 1171280995.png"
//               alt="Login Image"
//               width={280}
//               height={483}
//               className="rounded-[10px]"
//             />
//           </div>

//           {/* Image for Mobile */}
//           <div className="inline-block md:hidden">
//             <Image
//               src="/assets/img/login_bg.jpeg"
//               alt="Login Background"
//               width={280}
//               height={483}
//               className="rounded-[10px] w-full h-auto"
//             />
//           </div>

//           {/* Login Form */}
//           <div className="px-6 md:px-20 py-6 md:py-10 bg-[#89CEEFE5] rounded-[10px]">
//             <div className="mb-6">
//               <span className="font-bold text-[32px]">
//                 {loginType === "business" ? "Business Login 12" : "Individual Login 34"}
//               </span>
//               <p className="font-normal text-[20px]">
//                 Don’t have an account?{" "}
//                 <span className="underline cursor-pointer" onClick={() => alert("Redirect to Sign Up")}>
//                   Sign Up
//                 </span>
//               </p>
//             </div>

//             <form onSubmit={handleLogin}>
//               <div className="mb-4">
//                 <label htmlFor="email">Email</label>
//                 <input
//                   type="email"
//                   id="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2"
//                   required
//                 />
//               </div>

//               <div className="mb-8">
//                 <label htmlFor="password">Password</label>
//                 <input
//                   type="password"
//                   id="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full text-black outline-none rounded-[5px] border border-white bg-white/50 p-2"
//                   required
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-full rounded-[10px] bg-white border border-white shadow px-5 font-medium text-[#625F5F] text-[20px]"
//               >
//                 {loading ? "Logging in..." : "Login"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </Modal>
//     </>
//   );
// }
