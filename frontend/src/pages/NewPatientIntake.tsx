/**
 * NewPatientIntake.tsx
 *
 * This component renders the New Patient Intake Form.
 * Patients enter basic demographic information such as name, date of birth,
 * health card number, phone number, and address.
 *
 * The form uses React useState for controlled inputs and TailwindCSS for styling.
 * Currently, it logs the form state to the console — backend API integration will be added next.
 */

import { useState } from "react";
import axios from "axios";

/** Shape of the intake form fields */
interface IntakeFormData {
  fullName: string;
  dob: string;
  healthCard: string;
  phone: string;
  address: string;
}

export default function NewPatientIntake() {
  /**
   * Local state for managing form input fields.
   * Each field is controlled, meaning the UI reflects state directly.
   */
  const [form, setForm] = useState<IntakeFormData>({
    fullName: "",
    dob: "",
    healthCard: "",
    phone: "",
    address: "",
  });

  /**
   * Handles input changes on both <input> and <textarea>.
   * Uses the event "name" attribute to update the correct field.
   */
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  /**
   * Handles form submission.
   * Currently logs the form data — will later send data to the backend API.
   */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/intake",
        form
      );

      console.log("Server response:", response.data);

      alert("Form submitted successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was a problem submitting the form.");
    }
  }


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white shadow-lg rounded-xl p-6 border border-gray-200"
      >
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          New Patient Intake
        </h1>

        {/* Full Name Field */}
        <FormField
          label="Full Name"
          name="fullName"
          placeholder="Enter full name"
          value={form.fullName}
          onChange={handleChange}
        />

        {/* Date of Birth Field */}
        <FormField
          label="Date of Birth"
          name="dob"
          type="date"
          value={form.dob}
          onChange={handleChange}
        />

        {/* Health Card Field */}
        <FormField
          label="Health Card Number"
          name="healthCard"
          placeholder="e.g. 1234-567-890-AB"
          value={form.healthCard}
          onChange={handleChange}
        />

        {/* Phone Number Field */}
        <FormField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="e.g. 416-555-1234"
          value={form.phone}
          onChange={handleChange}
        />

        {/* Address: Multiline Textarea */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Address</label>
          <textarea
            name="address"
            placeholder="Enter address"
            value={form.address}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring focus:ring-blue-300 outline-none"
            rows={3}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Submit Form
        </button>
      </form>
    </div>
  );
}

/**
 * Reusable form field component for consistent styling.
 * This prevents repeated code for labels and inputs.
 */
interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  type?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  type = "text",
}: FormFieldProps) {
  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full p-3 rounded-lg border border-gray-300 focus:ring focus:ring-blue-300 outline-none"
        required
      />
    </div>
  );
}

