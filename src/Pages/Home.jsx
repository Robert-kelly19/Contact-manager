import React from "react";
import ContactCard from '../Components/ContactCard'
import Navbar from '../Components/Navbar'
export default function Home() {
  console.log(JSON.parse(localStorage.getItem("contact")));
  return (
    <>
      <Navbar />
      <div className="contact-list">
        {JSON.parse(localStorage.getItem("contact")) ? (
          <ContactCard contact={JSON.parse(localStorage.getItem("contact"))} />
        ) : (
          <h2 style={{ color: "#45b6fe" }}>No Contacts Available</h2>
        )}
      </div>
    </>
  );
}
