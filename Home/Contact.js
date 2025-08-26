import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div>

      {/* Contact Section */}
      <section id="contact">
        <h2>Contact Us</h2>
        <p>Have questions or want to share your own tips? Get in touch!</p>
        <form style={{marginLeft:"10px" ,borderRadius:"10px"}}>
          <label htmlFor="name">Name :   </label>
          <input style={{marginLeft:"10px" ,borderRadius:"10px"}} type="text" id="name" name="name" required /><br></br><br></br>

          <label htmlFor="email">Email :   </label>
          <input style={{marginLeft:"10px" ,borderRadius:"10px"}} type="email" id="email" name="email" required /><br></br><br></br>

          <label htmlFor="message">Message:  </label>
          <textarea id="message" name="message" required></textarea>
          <br></br><br></br>
          <button style={{borderRadius:"5px",backgroundColor:"green",color:"white"}}type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2023 Food & Finance. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
