import React, { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { IoLanguage } from "react-icons/io5";
import { CiBrightnessUp } from "react-icons/ci";
import { MdNotificationsActive } from "react-icons/md";

const Search = () => {
  const [aa, setaa] = useState(false);   // language
  const [cc, setcc] = useState(false);   // brightness
  const [dd, setdd] = useState(false);   // dropdown

  return (
    <div className="flex w-[80%] h-[10vh] mx-auto pl-7 items-center justify-between">
      
    

      <div
        className="flex items-center gap-2 rounded-2xl px-4 py-2 shadow-sm cursor-pointer"
        onClick={() => setdd(!dd)}
      >
        <IoIosSearch className="text-gray-500 text-xl hover:text-blue-500" />
        <p>search</p>
      </div>

     
      {dd && (
          
        <div className=" grid grid-cols-2 bg-gray-200  mt-[600px]  mr-[300px]  shadow-2xl">
    
          
          <div className="popular font-bold  text-sm  text-black p-16 capitalize  mt-3  ">
            <h2 className="text-xl hover:text-gray-700 ">---POPULAR SEARCH---</h2>
<h2 >.Analysis</h2>
<h2>.eCommerce</h2>
<h2>.crm</h2>
<h2>.user List</h2>

          </div>
          <div className=" popular font-bold text-sm  text-black p-11 capitalize mt-8  ">
            <h2  className="text-xl hover:text-gray-700">---APPS---</h2>
<h2>Calendar</h2>
<h2>Invoice List</h2>
<h2> user list</h2>
<h2>role & permissionss</h2>

          </div>
          <div className="popular font-bold text-sm  text-black p-11 capitalize    ">
            <h2 className="text-xl mt-2  hover:text-gray-700">---PAGES---</h2>
<h2>user Profile</h2>
<h2>account seetings</h2>
<h2>PRICING</h2>
<h2>FQA</h2>

          </div>
          <div className="popular font-bold text-sm  text-black p-11 capitalize  mt-0 ">
            <h2 className="text-xl hover:text-gray-700"> ---FORMATS & CHARTS--</h2>
<h2>Forms layout</h2>
<h2>form validations</h2>
<h2>form wizard</h2>
<h2>apex charts</h2>

          </div>
        
        </div>
      )}

      {/* Right Icons */}
      <div className="relative flex items-center gap-6">

        {/* Language */}
        <IoLanguage
          size={30}
          onClick={() => setaa(!aa)}
          className="cursor-pointer"
        />

        {aa && (
          <div className="absolute top-8 left-0 bg-gray-200 w-24 text-center rounded shadow-md">
            <p>English</p>
            <p>Urdu</p>
            <p>French</p>
          </div>
        )}

        {/* Brightness */}
        <div className="relative">
          <CiBrightnessUp
            size={30}
            onClick={() => setcc(!cc)}
            className="cursor-pointer"
          />

          {cc && (
            <div className="absolute top-8 bg-gray-200 w-24 text-center rounded shadow-md">
              <p>Light</p>
              <p>Dark</p>
            </div>
          )}
        </div>

        {/* Notification */}
        <MdNotificationsActive size={30} className="cursor-pointer" />
      </div>
    </div>
  );
};

export default Search;
