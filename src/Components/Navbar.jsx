import React from "react";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  let navigate = useNavigate();
  function handleAddContact() {
    navigate("/AddContact");
  }

  function handleList() {
    navigate("/list");
  }
  return (
    <>
      <div className="action">
        <div className="action1">
          <svg
            onClick={handleList}
            xmlns="http://www.w3.org/2000/svg"
            height="30px"
            viewBox="0 -960 960 960"
            width="40px"
            fill="#45b6fe"
          >
            <path d="M400-80 0-480l400-400 61 61.67L122.67-480 461-141.67 400-80Z" />
          </svg>
          <p onClick={handleList}>List</p>
        </div>
        <div className="action2">
          <svg
            onClick={handleAddContact}
            xmlns="http://www.w3.org/2000/svg"
            height="40px"
            viewBox="0 -960 960 960"
            width="40px"
            fill="#45b6fe"
          >
            <path d="M446.67-446.67H200v-66.66h246.67V-760h66.66v246.67H760v66.66H513.33V-200h-66.66v-246.67Z" />
          </svg>
        </div>
      </div>
      <h1>Contacts</h1>
      <div className="find">
        <input type="text" placeholder="Search" className="search" />
        <svg
          id="search-icon"
          xmlns="http://www.w3.org/2000/svg"
          height="40px"
          viewBox="0 -960 960 960"
          width="40px"
          fill="#45b6fe"
        >
          <path d="M792-120.67 532.67-380q-30 25.33-69.64 39.67Q423.39-326 378.67-326q-108.44 0-183.56-75.17Q120-476.33 120-583.33t75.17-182.17q75.16-75.17 182.5-75.17 107.33 0 182.16 75.17 74.84 75.17 74.84 182.27 0 43.23-14 82.9-14 39.66-40.67 73l260 258.66-48 48Zm-414-272q79.17 0 134.58-55.83Q568-504.33 568-583.33q0-79-55.42-134.84Q457.17-774 378-774q-79.72 0-135.53 55.83-55.8 55.84-55.8 134.84t55.8 134.83q55.81 55.83 135.53 55.83Z" />
        </svg>
      </div>
    </>
  );
}
