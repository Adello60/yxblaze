import React, { useState } from "react";
import { CalendarIcon, ClockIcon, UserIcon } from "lucide-react";
import emailjs from "emailjs-com";

export function BookingSection() {
  const [bookingStep, setBookingStep] = useState(1);
  const [style, setStyle] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const styles = [
    "Realism",
    "Minimalism",
    "Abstract",
    "Traditional",
    "Watercolor",
    "Other",
  ];
  const services = [
    "Consultation",
    "Small Tattoo (1-3 hours)",
    "Medium Tattoo (3-5 hours)",
    "Large Tattoo (5+ hours)",
    "Piercing",
    "Touch-up",
  ];
  const handleNextStep = (e) => {
    e.preventDefault();

    if (bookingStep === 1) {
      if (!service) {
        alert("Please select a service before proceeding.");
        return;
      }
    }

    setBookingStep(bookingStep + 1);
  };
  const handlePrevStep = () => {
    setBookingStep(bookingStep - 1);
  };

  const handleConfirmBooking = () => {
    if (!name || !email || !phone) {
      alert("Please fill in all contact details before confirming.");
      return;
    }

    const templateParams = { style, service, date, time, name, email, phone };

    emailjs
      .send(
        "service_3i3ek0e",
        "template_wk5ecah",
        templateParams,
        "wYyyvbqTCOdSH3JG2"
      )
      .then(() => {
        return emailjs.send(
          "service_3i3ek0e",
          "template_jea3sk8",
          templateParams,
          "wYyyvbqTCOdSH3JG2"
        );
      })
      .then(() => {
        setBookingStep(4);
      })
      .catch((err) => {
        console.log("Error sending email:", err);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <section id="booking" className="py-20 bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Book Your Appointment</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ready to get inked? Schedule your appointment with our talented
            artist and take the first step towards your new tattoo.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-gray-800 rounded-lg p-8">
          <div className="flex justify-between mb-8">
            <div
              className={`flex flex-col items-center ${
                bookingStep >= 1 ? "text-[#c09976]" : "text-gray-500"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  bookingStep >= 1 ? "bg-[#c09976] text-white" : "bg-gray-700"
                }`}
              >
                <UserIcon size={20} />
              </div>
              <span className="text-sm">Service</span>
            </div>
            <div
              className={`flex flex-col items-center ${
                bookingStep >= 2 ? "text-[#c09976]" : "text-gray-500"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  bookingStep >= 2 ? "bg-[#c09976] text-white" : "bg-gray-700"
                }`}
              >
                <CalendarIcon size={20} />
              </div>
              <span className="text-sm">Date & Time</span>
            </div>
            <div
              className={`flex flex-col items-center ${
                bookingStep >= 3 ? "text-[#c09976]" : "text-gray-500"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                  bookingStep >= 3 ? "bg-[#c09976] text-white" : "bg-gray-700"
                }`}
              >
                <ClockIcon size={20} />
              </div>
              <span className="text-sm">Confirmation</span>
            </div>
          </div>
          {bookingStep === 1 && (
            <form onSubmit={handleNextStep}>
              <div className="mb-6">
                <label className="block text-gray-300 mb-2">Tattoo Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                >
                  <option>Select a style</option>
                  {styles.map((style, index) => (
                    <option key={index} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-gray-300 mb-2">
                  Select Service
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                >
                  <option>Choose a service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
              <div className="text-right">
                <button
                  type="submit"
                  className=" hover:bg-[#c09976] border border-[#c09976] text-white px-6 py-2 rounded-md transition-colors"
                >
                  Next Step
                </button>
              </div>
            </form>
          )}
          {bookingStep === 2 && (
            <form onSubmit={handleNextStep}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-300 mb-2">
                    Select Date
                  </label>
                  <input
                    value={date}
                    required
                    onChange={(e) => setDate(e.target.value)}
                    type="date"
                    className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">
                    Select Time
                  </label>
                  <input
                    value={time}
                    type="time"
                    required
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <button
                  type="button"
                  className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors"
                  onClick={handlePrevStep}
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="border border-[#c09976] hover:bg-[#c09976] text-white px-6 py-2 rounded-md transition-colors"
                >
                  Next Step
                </button>
              </div>
            </form>
          )}
          {bookingStep === 3 && (
            <div>
              <div className="bg-gray-700 p-6 rounded-md mb-6">
                <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400">Styles</p>
                    <p>{style}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Service</p>
                    <p>{service}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Date</p>
                    <p>{date}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Time</p>
                    <p>{time}</p>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-gray-300 mb-2">Your Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                  placeholder="Enter your email address"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-300 mb-2">Phone Number</label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-md"
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="flex justify-between">
                <button
                  type="button"
                  className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors"
                  onClick={handlePrevStep}
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="border border-[#c09976] hover:bg-[#c09976] text-white px-6 py-2 rounded-md transition-colors"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
          {bookingStep === 4 && (
            <div className="text-center md:p-[2rem] text-white ">
              <h3 className="text-[1.5rem] mb-[1rem] ">
                Appointment Successfully Booked 🎉
              </h3>
              <p>Check your email for your appointment details.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
