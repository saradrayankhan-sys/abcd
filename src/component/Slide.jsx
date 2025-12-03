import React, { useState } from "react";
import { FaCircleDot, FaGreaterThan } from "react-icons/fa6";
import { GoDot } from "react-icons/go";
import { LiaPasteSolid } from "react-icons/lia";

const Slide = () => {
  const [open, setOpen] = useState(false);
  const [ayan, setayan] = useState(false);
  const [he, sethe] = useState(false);
  const [aca, setaca] = useState(false);
  const[cc,setcc]=useState(false)


  const handle=()=>{
    setcc(!cc)
  }

  return (
    <>
  <div className="w-[20%] bg-slate-200 mx-auto  shadow-sm">

     <div className="navbar flex  ">
        <div className="logo">
            <img src="/logo1.png" alt=""  className='w-[40px] m-5'/>
            
        </div>
        <div className="define  mt-6 text-gray-800 uppercase font-mono font-bold text-2xl  flex  gap-5 pl-8   ">
                <h1> Materio</h1>
                <FaCircleDot />
            </div>
    
       </div>
     
 


      
        {/* Dashboard */}
        <div>
          <h1
            onClick={() => setOpen(!open)}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#666",
              gap: "10px",
              cursor: "pointer",
            }}
          >
            <GoDot size={22} />
            Dashboard
            <FaGreaterThan
              size={14}
              style={{
                transform: open ? "rotate(90deg)" : "rotate(0deg)",
                transition: "0.2s",
              }}
            />
          </h1>

          {open && (
            <div style={{ marginLeft: "30px", marginTop: "8px" }}>
              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px", cursor: "pointer" }}>
                <GoDot size={18} /> CRM
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px", cursor: "pointer" }}>
                <GoDot size={18} /> Analysis
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px", cursor: "pointer" }}>
                <GoDot size={18} /> eCommerce
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px", cursor: "pointer" }}>
                <GoDot size={18} /> Academy
              </h2>
            </div>
          )}
        </div>

        {/* Front Pages */}
        <div>
          <h1
            onClick={() => setayan(!ayan)}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#666",
              gap: "10px",
              cursor: "pointer",
            
            }}
          >
            <GoDot size={22} />
            <LiaPasteSolid size={22} /> Front Pages
            <FaGreaterThan
              size={14}
              style={{
                transform: ayan ? "rotate(90deg)" : "rotate(0deg)",
                transition: "0.2s",
              }}
            />
          </h1>

          {ayan && (
            <div style={{ marginLeft: "30px", marginTop: "8px" }}>
              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> LANDING
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> PRICING
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> PAYMENT
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> CHECKOUT
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> HELP CENTER
              </h2>
            </div>
          )}
        </div>

        {/* Apps & Pages */}
        <div>
          <h1 className="text-black text-xl font-bold">---Apps & Pages---</h1>

          <div style={{ marginLeft: "10px" }}>
            <h1
              onClick={() => sethe(!he)}
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "24px",
                fontWeight: "bold",
                color: "#666",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <GoDot size={22} />
              eCommerce
              <FaGreaterThan
                size={14}
                style={{
                  transform: he ? "rotate(90deg)" : "rotate(0deg)",
                  transition: "0.2s",
                }}
              />
            </h1>

            {he && (
              <div style={{ marginLeft: "30px", marginTop: "8px" }}>
                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18} /> Dashboard
                </h2>

              <h2
  style={{
    display: "flex",
    alignItems: "center",
    fontSize: "20px",
    fontWeight: "600",
    gap: "8px",
  }}
>
  <button
    onClick={handle}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      background: "none",
      border: "none",
      padding: 0,
      cursor: "pointer",
     
    }}
  >
    <GoDot size={18} /> Product <FaGreaterThan  size={18}/>
  </button>
  
</h2>

 { cc&& (
  
             
                <div style={{ marginLeft: "30px", marginTop: "8px" }}>
                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18}   /> list
                </h2>
                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18}   /> add
                </h2>
                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18}   /> catageroy
                </h2>
              </div>
                  
                
            )}

                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18} /> Orders
                </h2>

                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18} /> List
                </h2>

                <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                  <GoDot size={18} /> Detail
                </h2>
              </div>
            )}


           
          </div>
        </div>

        {/* Academy */}
        <div style={{ marginLeft: "10px" }}>
          <h1
            onClick={() => setaca(!aca)}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#666",
              gap: "10px",
              cursor: "pointer",
            }}
          >
            <GoDot size={22} />
            Academy
            <FaGreaterThan
              size={14}
              style={{
                transform: aca ? "rotate(90deg)" : "rotate(0deg)",
                transition: "0.2s",
              }}
            />
          </h1>

          {aca && (
            <div style={{ marginLeft: "30px", marginTop: "8px" }}>
              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> Dashboard
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> My Course
              </h2>

              <h2 style={{ display: "flex", alignItems: "center", fontSize: "20px", fontWeight: "600", gap: "8px" }}>
                <GoDot size={18} /> Course Detail
              </h2>
            </div>
          )}
        </div>

<div className="mt-3 pl-5">
  <h1 className="flex text-gray-500 text-[20px] font-bold gap-[8px]">
    <GoDot size={18} /> Email
  </h1>

  <h1 className="flex items-center gap-[8px] text-gray-500 text-[20px]">
    <GoDot size={18} /> Chats
  </h1>

  <h1 className="flex items-center gap-[8px] text-gray-500 text-[20px]">
    <GoDot size={18} /> Calendar
  </h1>

  <h1 className="flex items-center gap-[8px] text-gray-500 text-[20px]">
    <GoDot size={18} /> Kanban
  </h1>

  <h1 className="flex items-center gap-[8px] text-gray-500 text-[20px]">
    <GoDot size={18} /> Invoice
  </h1>
</div>

          </div>

    </>
  );
};

export default Slide;
