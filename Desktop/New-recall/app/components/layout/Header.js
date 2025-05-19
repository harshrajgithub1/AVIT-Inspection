"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import Individual from "../modal/auth/login/individual/page";
import Business from "../modal/auth/login/business/page";
import ContactUs from "../modal/ContactUs";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

export default function Header({ membershipRef }) {
  const router = useRouter();
  const navLinks = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileImage, setProfileImage] = useState("");

  const [logInModal, setLogInModal] = useState(false);
  const [showServicesPopup, setShowServicesPopup] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [loginType, setLoginType] = useState("");
  const [contactModal, setContactModal] = useState(false);
  const [isBusiness, setIsBusiness] = useState(false);

  const [showDropdown, setShowDropdown] = useState(false);
    const [openHammenu, setOpenHammenu]= useState(false)
    const [openLogin, setOpenLogin] = useState(false)
    const toggleDropdown = () => {
      setShowDropdown((prev) => !prev);
    };
    const toggleLogin=()=>{
      setOpenLogin((prev)=> !prev)
    }

    const handleMembershipClick = () => {
      console.log("clicked")
      membershipRef?.current?.scrollIntoView({ behavior: 'smooth' });
    };

  // useEffect(() => {
  //   const storedToken = sessionStorage.getItem("access_token");
  //   setIsLoggedIn(!!storedToken);
  //   if (storedToken) {
  //     try {
  //       const decodedToken = jwt.decode(storedToken);
  //       setIsLoggedIn(true);
  //       if (decodedToken?.first_name) {
  //         setUsername(decodedToken.first_name);
  //       }
  //     } catch (error) {
  //       console.error("Error decoding token:", error);
  //       setIsLoggedIn(false);
  //       setUsername("");
  //     }
  //   }
  // }, []);

  const checkAuthStatus = () => {
    const storedToken = sessionStorage.getItem("access_token");
    setIsLoggedIn(!!storedToken);
    if (storedToken) {
      try {
        const decodedToken = jwt.decode(storedToken);
        if (decodedToken?.profile_image) {
          setProfileImage(decodedToken.profile_image);
        } else {
          setProfileImage("/assets/img/Default-pic.png");
        }
        if (decodedToken?.is_business) {
          setIsBusiness(true);
        } else {
          setIsBusiness(false);
        }
      } catch (error) {
        console.error("Error decoding token:", error);
        setIsLoggedIn(false);
        setUsername("");
      }
    } else {
      setIsLoggedIn(false);
      // setUsername("");
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const onToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogInModal = (type) => {
    setLoginType(type);

    setLogInModal(true);
  };

  const handleContactModal = () => {
    setContactModal(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("access_token");
    setIsLoggedIn(false);
    console.log("User logged out");
    router.push("/");
  };

  // useEffect(() => {

  // }, [logInModal]);

  const handleLoginSuccess = () => {
    // This function will be called by the login modals upon successful login
    setLogInModal(false); // Close the login modal
    checkAuthStatus(); // Re-check the authentication status and update header
  };

  return (
    <>
      <header className="px-8 py-4 fixed top-[30px] left-[20px] right-[20px]  z-50 bg-gradient-to-r from-[rgba(219,243,255,0.9)] to-[rgba(118,198,236,0.9)] border border-[#89CEF0] border-image-slice 1 rounded-[20px] shadow-[0px_2px_2px_0px_#00000033] backdrop-blur-[4px]">
        <nav className="flex justify-between mx-auto">
          <div onClick={() => router.push("/")}>
            <Image
              src="/assets/img/logo 1.png"
              alt="logo"
              width={100}
              height={32}
              priority={true}
              className="cursor-pointer"
              style={{ width: "100", height: "32" }}
            />
          </div>

          <div
            ref={navLinks}
            className={`nav__bar nav-links duration-500 lg:static absolute lg:min-h-fit min-h-[60vh] left-0 ${
              isOpen ? "open" : "close"
            } lg:w-auto w-full flex items-center px-5`}
          >
            <span className="clsose_menu text-black pr-2" onClick={() => setIsOpen(false)}>
              Close
            </span>
            <ul className="flex lg:flex-row flex-col lg:items-center lg:gap-[2.18vw] gap-7">
              <li
                className=" text-[#625F5F] font-medium cursor-pointer hover:text-black"
                // onClick={() => router.push("/")}
              >
                 <Link href="/">
                Home
                </Link>
              </li>
              <li className="text-[#625F5F] font-medium cursor-pointer hover:text-black">
                <Link href="/whoweare">
                  About</Link>
              </li>
              <li
                className="text-[#625F5F] font-medium cursor-pointer hover:text-black list_li"
                onMouseEnter={() => setShowServicesPopup(true)}
                onMouseLeave={() =>
                  setTimeout(() => setShowServicesPopup(false), 200)
                }
              >
                Services
                {showServicesPopup && (
                  <ul className="static lg:absolute lg:pl-6 lg:pr-8 lg:py-5 lg:bg-white lg:border lg:border-gray-200 shadow-lg rounded-lg">
                    <li
                      className="font-medium lg:py-5 lg:pr-3 cursor-pointer border-b border-[#DADADA] text-[#625F5F] hover:text-black"
                      // onClick={() => router.push("/individual")}
                    >
                        <Link href="/individual">
                      Recall for Individual
                      </Link>
                    </li>
                    <li
                      className="font-medium lg:py-5 lg:pr-3  cursor-pointer border-b border-[#DADADA] text-[#625F5F] hover:text-black"
                      // onClick={() => router.push("/business")}
                    >
                       <Link href="/business">
                      Recall for Businesses
                      </Link>
                    </li>
                    <li
                      className="font-medium lg:py-5 lg:pr-3  cursor-pointer border-b border-[#DADADA] text-[#625F5F] hover:text-black"
                      // onClick={() => router.push("/corporate")}
                    >
                       <Link href="/corporate">
                      Recall for Corporates
                      </Link>
                    </li>
                    <li
                      className="font-medium lg:py-5 lg:pr-3  cursor-pointer  text-[#625F5F] hover:text-black"
                      // onClick={() => router.push("/recycling")}
                    >
                      <Link href="/recycling">
                      Recycling with Recall
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
              <li className="text-[#625F5F] font-medium cursor-pointer hover:text-black">
              <Link href="/#membershipSection">Membership</Link> 
              </li>
              <li
                className="text-[#625F5F] font-medium cursor-pointer hover:text-black"
                // onClick={() => router.push("/events")}
              >
                 <Link href="/events">
                Events
                </Link>
              </li>

              
              <li
  className="sm:hidden text-[#625F5F] font-medium cursor-pointer hover:text-black relative"
>
  <div onClick={() => setShowLoginPopup(!showLoginPopup)}>LogIn</div>

  {showLoginPopup && (
    <ul className="lg:hidden absolute left-0 top-full w-[200px] bg-white border border-gray-200 shadow-lg rounded-lg z-50">
      <li
        className="font-medium py-3 px-4 cursor-pointer border-b border-[#DADADA] text-[#625F5F] hover:text-black"
        onClick={() => {
          setShowLoginPopup(false);
          handleLogInModal("individual");
        }}
      >
        
        Login as Individual
        
      </li>
      <li
        className="font-medium py-3 px-4 cursor-pointer text-[#625F5F] hover:text-black"
        onClick={() => {
          setShowLoginPopup(false);
          handleLogInModal("business");
        }}
      >
        Login as Business
      </li>
    </ul>
  )}
</li>

            </ul>
          </div>

          <div className="flex items-center gap-6">
            <ul className="hidden lg:block">
              <li
                className="text-[#625F5F] font-medium cursor-pointer hover:text-black "
                onClick={() => handleContactModal()}
              >
                Contact Us
              </li>
            </ul>

            <div
              className="relative hidden lg:block"
              onMouseEnter={() => setShowLoginPopup(true)}
              onMouseLeave={() => setShowLoginPopup(false)}
            >
              {isLoggedIn ? (
                <div className="w-[30px] h-[30px] rounded-full overflow-hidden cursor-pointer">
                  <Image
                    src={profileImage}
                    alt="User"
                    width={30} 
                    height={30}
                    unoptimized={true}
                    className="rounded-full object-cover w-full h-full"
                  />
                </div>
              ) : (
                <button
                  className="bg-white px-5 py-2 rounded-[10px] text-black font-medium outline-none hover:text-black"
                  style={{ boxShadow: "0px 2px 2px 0px #00000040" }}
                >
                  Login
                </button>
              )}

              {showLoginPopup && (
                <div className="absolute right-0  text-black bg-white border border-[#F1F1F1] rounded-[10px] py-5 pr-[32px] pl-6 shadow-[0px_4px_4px_0px_#00000040]">
                  <div className="flex items-center gap-[10px] pr-3 border-b border-[#89CFF0]">
                    <Image
                      src="/assets/img/mdi_account.svg"
                      alt="account"
                      width={24}
                      height={24}
                      className="cursor-pointer "
                    />

                    <button
                      onClick={() => {
                        if (isLoggedIn) {
                          if (isBusiness) {
                            router.push("/dashboard-business");
                          } else {
                            router.push("/dashboard-individual");
                          }
                        } else {
                          handleLogInModal("individual");
                        }
                      }}
                      className="font-medium pr-3 py-5 text-[#625F5F] whitespace-nowrap min-w-max hover:text-black"
                    >
                      {isLoggedIn ? "Your Dashboard" : "Login as Individual"}
                    </button>
                  </div>
                  <div className="flex items-center gap-[10px]">
                    <Image
                      src={
                        isLoggedIn
                          ? "/assets/img/tabler_logout.svg"
                          : "/assets/img/mdi_account.svg"
                      }
                      alt="account"
                      width={24}
                      height={24}
                      className="cursor-pointer"
                    />
                    <button
                      onClick={() => {
                        if (isLoggedIn) {
                          handleLogout();
                        } else {
                          handleLogInModal("business");
                        }
                      }}
                      className="font-medium text-[#625F5F] pr-3 py-5 whitespace-nowrap min-w-max hover:text-black"
                    >
                      {isLoggedIn ? "Logout" : "Login as Business"}
                    </button>
                  </div>
                </div>
              )}
            </div>
            {/* )} */}
            <div 
            onClick={()=>setOpenHammenu(!openHammenu  )} 
            className=" lg:hidden flex flex-col justify-start  relative "
            >
            <Image
              src="/assets/img/solar_hamburger-menu-bold.svg"
              alt="menu"
              width={30}
              height={30}
              className="text-3xl cursor-pointer lg:hidden"
              priority={true}
              name="menu"
              // onClick={() => onToggleMenu()}
            />

            {
                    openHammenu   &&(
                      <div
                      
                      className="max-h-[700px] overflow-y-auto absolute  right-1 mt-10 w-[250px] bg-white  pl-[24px] flex flex-col items-start rounded-[10px]
                      shadow-[ 0px 4px 4px 0px rgba(0, 0, 0, 0.25) border "
                      style={{
                       
                        scrollbarWidth: 'none',     
                        msOverflowStyle: 'none'      
                      }}

                      > 
                      <ul className="list-none py-[20px] gap-[16px] w-full mr-2 pr-6">
                      <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                      <Link href="/">
                Home
                </Link>
                      </li>
                
                      <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                      <Link href="/whoweare">
                  About
                  </Link>
                      </li>
                
                      {/* Services with toggle dropdown */}
                      <li
                        onClick={(e)=>{toggleDropdown() 
                         e.stopPropagation()
                        }}
                        className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]"
                      >
                        Services
                        {showDropdown && (
                          <ul className="ml-[10px] mt-[8px] ">
                            <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-[8px] text-[#625F5F] font-[500] text-[14px]">
                            <Link href="/individual "  onClick={() => setOpenHammenu(false)}>
                      Recall for Individual
                      </Link>
                            </li>
                            <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-[8px] text-[#625F5F] font-[500] text-[14px]">
                            <Link href="/business" onClick={() => setOpenHammenu(false)}>
                      Recall for Businesses
                      </Link>
                            </li>
                            <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-[8px] text-[#625F5F] font-[500] text-[14px]">
                            <Link href="/corporate" onClick={() => setOpenHammenu(false)}>
                      Recall for Corporates
                      </Link>
                            </li>
                            <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-[8px] text-[#625F5F] font-[500] text-[14px]">
                            <Link href="/recycling" onClick={() => setOpenHammenu(false)}>
                      Recycling with Recall
                      </Link>
                            </li>
                          </ul>
                        )}
                      </li>
                
                      <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                      {/* <Link href="#">Membership</Link> */}
                      <Link href="/#membershipSection" onClick={() => setOpenHammenu(false)}>Membership</Link> 
                      </li>
                
                      <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                      <Link href="/events" onClick={() => setOpenHammenu(false)}>
                Events
                </Link>
                      </li>
                      <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]"
                       onClick={() => handleContactModal()}
                      >
                        Contact Us
                      </li>
                      <li onClick={(e)=>{toggleLogin()
                        e.stopPropagation()
                      }} className="cursor-pointer p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                        Login
                        {openLogin &&(
                           <ul>    <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                             <div   className=" flex gap-[10px] ">
                               {/* <Image 
                               src='/assets/icons/mdi_account.png'
                               height={24}
                               width={24}
                               alt="img"
                               /> */}
                               <p  className="whitespace-nowrap"
                                onClick={() => {
                                  setShowLoginPopup(false);
                                  handleLogInModal("individual");
                                  setOpenHammenu(false)
                                }}
                               >
                                Login as Individual
                                </p>
                             </div ></li>
                             <li className="p-[8px] rounded-[5px] border border-[#F1F1F1] shadow-[0px_2px_2px_rgba(0,0,0,0.05)] mb-2 text-[#625F5F] font-[500] text-[14px]">
                             <div className=" flex gap-[10px]">
                              {/* <Image 
                                src='/assets/icons/bxs_business.png'
                                height={24}
                                width={24}
                                alt="img"
                                /> */}
                                <p  className="whitespace-nowrap"
                                onClick={() => {
                                  setShowLoginPopup(false);
                                  handleLogInModal("business");
                                  setOpenHammenu(false)
                                }}
                                >Login as Business</p>
                              </div>
                             </li> 
                             </ul>
                        )}
                        </li>
                        
                    </ul>
                     </div>
                     )
                 }
            </div>
          </div>
        </nav>
      </header>

      {logInModal && loginType === "individual" && (
        <Individual
          logInModal={logInModal}
          onClose={() => setLogInModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {logInModal && loginType === "business" && (
        <Business
          logInModal={logInModal}
          onClose={() => setLogInModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      <ContactUs
        contactModal={contactModal}
        onClose={() => setContactModal(false)}
      />
    </>
  );
}
