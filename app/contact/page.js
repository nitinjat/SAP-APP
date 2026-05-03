// "use client";

// export default function Contact() {

//   const handlePayment = async () => {
//     const res = await fetch("/api/payment", {
//       method: "POST",
//       body: JSON.stringify({ amount: 500 })
//     });

//     const order = await res.json();

//     const options = {
//       key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
//       amount: order.amount,
//       currency: "INR",
//       name: "CA Services",
//       description: "Consultation Fee",
//       order_id: order.id,
//       handler: function () {
//         alert("Payment Successful");
//       }
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   return (
//     <div>
//       <h2>Contact Us</h2>

//       <div className="card">
//         <p>Email: ca@email.com</p>
//         <p>Phone: +91 9999999999</p>

//         <button className="btn" onClick={handlePayment}>
//           Pay Consultation Fee ₹500
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

export default function Contact() {
  return (
    <div id="contents">
      <div className="clearfix">

        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="contact-box">
            <h2>Contact Info</h2>

            <ul className="contact-list">
              <li>
                <p>
                  <span className="icon home"></span>
                  <em>
                    Your CA Firm <br />
                    Daulatabad, India
                  </em>
                </p>
              </li>

              <li>
                <p className="phone">
                  Phone: +91 9876543210
                </p>
              </li>

              <li>
                <p className="mail">
                  Email: your@email.com
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          <h1>Contact</h1>
          <h2>Send Us a Quick Message</h2>

          <p>
            Need help with GST, Income Tax or business setup? Send us a message.
          </p>

          <form className="message-form">
            <label>First Name</label>
            <input type="text" />

            <label>Last Name</label>
            <input type="text" />

            <label>Email Address</label>
            <input type="email" />

            <label>Message</label>
            <textarea rows="5"></textarea>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}