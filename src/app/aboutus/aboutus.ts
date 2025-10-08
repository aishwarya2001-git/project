import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aboutus',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="about-container">
      <div class="content-wrapper">
        <h1>About Us</h1>
        <p class="subtitle">Discover what makes our hotel special</p>

        <div class="boxes">
          <div class="box big" id="luxury">
            <h3>Luxury Rooms</h3>
            <p>Experience ultimate comfort and elegance in our premium rooms.</p>
          </div>
          <div class="box big" id="service">
            <h3>24/7 Service</h3>
            <p>Our dedicated staff ensures your stay is unforgettable.</p>
          </div>
          <div class="box" id="amenities">
            <h3>Top Amenities</h3>
            <p>From spa to gym, enjoy our world-class facilities during your stay.</p>
          </div>
          <div class="box" id="location">
            <h3>Prime Location</h3>
            <p>Stay in the heart of the city with easy access to attractions.</p>
          </div>
          <div class="box" id="dining">
            <h3>Fine Dining</h3>
            <p>Enjoy exquisite cuisines crafted by our expert chefs.</p>
          </div>
          <div class="box" id="events">
            <h3>Event Hosting</h3>
            <p>Host weddings, conferences, and parties with our premium spaces.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-container {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      padding: 3rem 1rem; /* top padding increased */
      background: linear-gradient(135deg, #9268fcff, #fad0c4);
    }

    .content-wrapper {
      width: 200%;
      max-width: 1400px;
      text-align: center;
      margin-top: 2.5rem; /* moves heading a little up */
    }

    h1 {
      font-size: 5rem;
      color: hsla(330, 33%, 97%, 1.00);
      margin-bottom: 0.5rem;
    }

    .subtitle {
      font-size: 3rem;
      color: #0a0b0bff;
      margin-bottom: 3rem; /* adds gap before boxes */
    }

    .boxes {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      justify-items: center;
    }

    .box {
      width: 100%;
      max-width: 550px;
      padding: 1.8rem;
      border-radius: 20px;
      color: white;
      font-weight: 600;
      box-shadow: 0 8px 20px rgba(0,0,0,0.15);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .box.big {
      grid-column: span 2;
      font-size: 3rem;
      padding: 2.5rem;
    }

    .box h3 {
      margin-bottom: 1rem;
      font-size: 3rem;
    }

    .box p {
      font-weight: 400;
      font-size: 3rem;
    }

    /* Vibrant gradient backgrounds */
    .box#luxury { background: linear-gradient(135deg, #ff6a00, #ee0979); }
    .box#service { background: linear-gradient(135deg, #43cea2, #185a9d); }
    .box#amenities { background: linear-gradient(135deg, #f7971e, #ffd200); }
    .box#location { background: linear-gradient(135deg, #ff512f, #dd2476); }
    .box#dining { background: linear-gradient(135deg, #00c6ff, #0072ff); }
    .box#events { background: linear-gradient(135deg, #f857a6, #ff5858); }

    .box:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 30px rgba(0,0,0,0.25);
    }

    /* Responsive adjustments */
    @media (max-width: 1024px) {
      .boxes { grid-template-columns: 1fr; }
      .box.big { grid-column: span 1; }
      h1 { font-size: 2.5rem; }
      .subtitle { font-size: 1rem; }
    }

    @media (max-width: 768px) {
      .about-container { padding: 2rem 1rem; }
      .box { padding: 1.5rem; }
      .box h3 { font-size: 1.3rem; }
      .box p { font-size: 0.95rem; }
    }

    @media (max-width: 480px) {
      h1 { font-size: 2rem; }
      .subtitle { font-size: 0.9rem; }
      .box { padding: 1.2rem; }
      .box h3 { font-size: 1.2rem; }
      .box p { font-size: 0.9rem; }
    }
  `]
})
export class AboutUsComponent {}
