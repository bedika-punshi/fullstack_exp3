import contactimage from "../assets/contact.jpg";
function Contact() {

  return (
    <div className="page">
      <div className ="contact-container">
        <div className="contact-text">
      
      <h1>Contact</h1>    
      <p>Email: bedikapunshi@gmail.com</p>
      <p>Phone: 8979XXXXXX</p>
      <p>Location: Chandigarh, India</p>
    </div>
    <img src={contactimage} alt="Contact" className="contact-img" />  
    </div>
  </div>
  );
}

export default Contact;
