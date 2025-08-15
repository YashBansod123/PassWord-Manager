import React from "react";
import { useRef } from "react";
import { useState, useEffect } from "react";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const ref = useRef();
  const [passwordArray, setPasswordArray] = useState([]); // [PasswordArray,]
  const refPassword = useRef();

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, []);

  const showPassword = () => {
    alert("this is password");
    refPassword.current.type === "password"
      ? (refPassword.current.type = "text")
      : (refPassword.current.type = "password");
    if (ref.current.classList.contains("fa-eye")) {
      ref.current.classList.remove("fa-eye");
      ref.current.classList.add("fa-eye-slash");
    } else {
      ref.current.classList.remove("fa-eye-slash");
      ref.current.classList.add("fa-eye");
    }
  };
  const savePassword = () => {
    console.log(form);
    
    console.log(passwordArray);
    setForm({ site: "", username: "", password: "" });
     if(form.site.length>3 && form.username.length>3 && form.password.length>3){
       setPasswordArray([...passwordArray, {...form, id: uuidv4()}]);
      localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]));
     
     toast('Password saved!', {
      
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
     }
     else{
      toast('Please enter valid details!', {
      
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
        });
     }
  };

  const deletePassword = (id) => {
    let c= confirm("Do you want delete this password?");
    if(c){
  console.log("deleted", id);
  setPasswordArray(passwordArray.filter((password) => password.id !== id));
  localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((password) => password.id !== id)));
    }
     toast('Password Deleted!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
}); 
};
const editPassword = (id) => {
  
  setForm(passwordArray.filter((password) => password.id === id)[0]);
   setPasswordArray(passwordArray.filter((password) => password.id !== id));

}
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const copyText = (text) => {

    navigator.clipboard.writeText(text);
   toast('Copy to clipboard!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
   



  };
  return (
    
    <>
    <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
/>
<div className="bg-gray-900 text-white p-3 rounded-xl shadow-xl 
                max-w-full sm:max-w-md md:max-w-xl lg:max-w-2xl 
                mx-2 sm:mx-4 md:mx-auto mt-4 sm:mt-6 md:mt-10">
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-green-500">&lt;</span>
          Pass<span className="text-green-500">OP/</span>
          <span className="text-green-500">&gt;</span>
        </h1>
        <p className="text-gray-400 mb-6">Your Password Manager</p>

        {/* Single Input */}
        <div className="mb-4">
          <input
            onChange={handleChange}
            value={form.site}
            type="text"
            placeholder="Enter website name"
            name="site"
            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        {/* Two Inputs in a row */}
        <div className="flex gap-4">
          <input
            onChange={handleChange}
            value={form.username}
            type="text"
            placeholder="Username"
            name="username"
            className="w-1/2 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div className="relative w-1/2">
            <input
              ref={refPassword}
              onChange={handleChange}
              value={form.password}
              type="password"
              placeholder="Password"
              name="password"
              className="w-full px-4 py-2 pr-10 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <i
              ref={ref}
              onClick={showPassword}
              className="fa-solid fa-eye text-gray-400 absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer hover:text-green-500"
            ></i>
          </div>
        </div>
        <button
          onClick={savePassword}
          className="px-4 py-2 mt-3 rounded-lg bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <i class="fa-solid fa-circle-plus mx-2"></i> Add Password
        </button>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full table-auto text-left bg-gray-900 rounded-lg shadow-lg">
            <thead className="bg-gray-800 text-green-400">
              <tr>
                <th className="px-4 py-3">Site</th>
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Password</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {passwordArray.length === 0 ? (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-4 text-center text-gray-500"
                  >
                    No passwords saved yet.
                  </td>
                </tr>
              ) : (
                passwordArray.map((item, id) => (
                  <tr
                    key={id}
                    className="border-t border-gray-700 hover:bg-gray-800"
                  >
                    <td className="px-4 py-3 text-white cursor-pointer group">
                      <div className="hover flex items-center justify-between w-full">
                        <a
                          href={item.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline text-green-400"
                        >
                          {item.site}
                        </a>
                        <i onClick ={() => copyText(item.site)} className="fa-solid fa-copy  text-gray-400 hover:text-green-500 ml-3 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200"></i>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-white cursor-pointer group">
                      <div className="hover flex items-center justify-between w-full">
                      {item.username}
                      <i onClick={() => copyText(item.username)} className="fa-solid fa-copy  text-gray-400 hover:text-green-500 ml-3 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-200"></i>
                      </div>
                      </td>
                    <td className="px-4 py-3 text-white tracking-widest">
                      ••••••••
                    </td>
                    <td>
                      <button
                        onClick={() => {deletePassword(item.id)}}
                        className=" px-1 py-1 m-1 rounded-lg bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <i className="fa-solid fa-trash mx-2"></i> 
                      </button>
                       <button
                        onClick={() => {editPassword(item.id)}}
                        className="px-1 py-1 m-1 rounded-lg bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <i className="fa-solid fa-pen-to-square mx-2"></i>
                        
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div class="fixed top-0 z-[-2] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>
    </>
  );
};

export default Manager;
