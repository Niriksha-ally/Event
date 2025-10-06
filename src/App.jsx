import React from 'react';
import './App.css'


function App() {
  return (
    <>
      <section className ='Head'>
        <h1>Beach Clean Up</h1>
        <nav>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
      </section>

      <section className ='Details'>
        <h2>Welcome to Beach Cleaning!</h2>
        <p>Lets make this program a great sucess by keeping our sea shore clean</p>
        <nav>
          <ul>
            <li>Date: 09/10/2025</li>
            <li>Time: 10.00 AM</li>
            <li>Venue: Malpe Beach</li>
          </ul>
        </nav>
      </section>

      <section className ='Speakers'>
        <h2>Key speakers</h2>
        <div>
          <h3>Sushma</h3>
          <img src = "https://randomuser.me/api/portraits" alt="Sushma"/>
          <p>Environmentalist</p>
        </div>
        <div>
          <h3>Ravi</h3>
          <img src = "https://randomuser.me/api/portraits" alt="Ravi"/>
          <p>Volunteer</p>
        </div>
      </section>

      <section className ='Schedule'>
        <h2>Event Schedule</h2>
        <p><strong>10.00 Am</strong> Prayer</p>
        <p><strong>10.15 AM</strong>Beach Cleaning</p>
        <p><strong>12.00 PM</strong>Lunch</p>
      </section>

      <section className ='Register'>
        <h2>Register Now</h2>
        <button>Register</button>
      </section>

      <section className='Footer'>
          <p>Contact: user@example.com</p>
        <p>&copy; 2025 Beach Clean Up. All rights reserved.</p>
      </section>   
    </>
  )
}

export default App
