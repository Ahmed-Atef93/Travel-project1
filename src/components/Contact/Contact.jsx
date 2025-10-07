import React from 'react'

export default function Contact() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Contact Us</h2>
      <p>We’d love to hear from you! 💬</p>

      <form style={{ maxWidth: "400px", margin: "20px auto" }}>
        <input 
          type="text" 
          placeholder="Your Name" 
          className="form-control mb-3" 
          style={{ width: "100%", padding: "10px" }}
        />
        <input 
          type="email" 
          placeholder="Your Email" 
          className="form-control mb-3" 
          style={{ width: "100%", padding: "10px" }}
        />
        <textarea 
          placeholder="Your Message" 
          rows="4"
          className="form-control mb-3"
          style={{ width: "100%", padding: "10px" }}
        />
        <button 
          type="submit" 
          style={{ padding: "10px 20px", background: "black", color: "white", border: "none", borderRadius: "5px" }}
        >
          Send
        </button>
      </form>
    </div>
  )
}
