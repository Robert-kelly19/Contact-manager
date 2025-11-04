import React, { use } from "react";
import Header from "../Components/Header";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { Phone, PhoneCall } from "lucide-react";
import contactValidationSchema from "../validate";
export default function AddContact() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      name: "",
      number: "",
      email: "",
      address: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: (values, { resetForm }) => {
      localStorage.setItem("contact", JSON.stringify(values));
      resetForm();
      navigate("/");
    },
  });
  return (
    <>
      <Header action={{ name: "New Contact" }} />
      <div className="form-container">
        <form onSubmit={formik.handleSubmit} className="form">
          <div className="name">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={formik.handleChange}
              value={formik.values.name}
              required
            />
            {formik.touched.name && formik.errors.name ? (
              <div className="error">
                {formik.errors.name}
              </div>
            ) : null}
          </div>
          <div className="tell">
            <label htmlFor="tel">Number:</label>
            <input
              type="tel"
              name="number"
              placeholder="Phone Number"
              onChange={formik.handleChange}
              value={formik.values.number}
              required
            />
            {formik.touched.number && formik.errors.number ? (
              <div className="error">
                {formik.errors.number}
              </div>
            ) : null}
          </div>
          <div className="email">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={formik.handleChange}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email ? (
              <div className="error">
                {formik.errors.email}
              </div>
            ) : null}
          </div>
          <div className="address">
            <label htmlFor="address">Address</label>
            <input
            type="text"
            name="address"
            placeholder="Address"
            onChange={formik.handleChange}
            value={formik.values.address}
          />
          </div>
          <button type="submit" className="submit-button">
            Add Contact
          </button>
        </form>
      </div>
    </>
  );
}
