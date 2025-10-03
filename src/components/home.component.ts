import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home-container">
      <div class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">
            Experience Luxury at 
            <span class="gradient-text">Our Hotel</span>
          </h1>
          <p class="hero-description">
            Discover exceptional hospitality with premium accommodations, 
            world-class amenities, and unforgettable experiences.
          </p>
          
          <div class="hero-actions">
            <button (click)="getStarted()" class="btn-primary">
              Get Started
            </button>
            <button (click)="learnMore()" class="btn-secondary">
              Learn More
            </button>
          </div>
        </div>
        
        <div class="hero-image">
          <img 
            src="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg" 
            alt="Luxury Hotel"
            class="hotel-image"
          />
        </div>
      </div>

      <div class="features-section">
        <div class="features-container">
          <h2 class="features-title">Why Choose Our Hotel?</h2>
          
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">🏨</div>
              <h3>Luxury Rooms</h3>
              <p>Premium accommodations with stunning views and modern amenities</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">🍽️</div>
              <h3>Fine Dining</h3>
              <p>World-class restaurants serving exquisite cuisine from around the globe</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">🏊‍♂️</div>
              <h3>Premium Amenities</h3>
              <p>Spa, pool, fitness center, and exclusive facilities for your comfort</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">🌟</div>
              <h3>5-Star Service</h3>
              <p>Exceptional hospitality and personalized service 24/7</p>
            </div>
          </div>
        </div>
      </div>

      <div class="cta-section">
        <div class="cta-content">
          <h2>Ready to Book Your Stay?</h2>
          <p>Join thousands of satisfied guests who have experienced our exceptional hospitality</p>
          <button (click)="getStarted()" class="btn-cta">
            Book Your Room Now
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: calc(100vh - 70px);
    }

    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 4rem 1rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
    }

    .hero-content {
      animation: fadeInLeft 1s ease-out;
    }

    @keyframes fadeInLeft {
      from {
        opacity: 0;
        transform: translateX(-50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .hero-title {
      color: white;
      font-size: 3.5rem;
      font-weight: 700;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }

    .gradient-text {
      background: linear-gradient(135deg, #fbbf24, #f59e0b);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-description {
      color: #e5e7eb;
      font-size: 1.25rem;
      line-height: 1.6;
      margin-bottom: 2.5rem;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
    }

    .btn-primary, .btn-secondary {
      padding: 1rem 2rem;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #fbbf24, #f59e0b);
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(251, 191, 36, 0.4);
    }

    .btn-secondary {
      background: transparent;
      color: white;
      border: 2px solid white;
    }

    .btn-secondary:hover {
      background: white;
      color: #667eea;
      transform: translateY(-2px);
    }

    .hero-image {
      animation: fadeInRight 1s ease-out;
    }

    @keyframes fadeInRight {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .hotel-image {
      width: 100%;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      transition: transform 0.3s ease;
    }

    .hotel-image:hover {
      transform: scale(1.05);
    }

    .features-section {
      padding: 5rem 1rem;
      background: #f8fafc;
    }

    .features-container {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }

    .features-title {
      color: #1f2937;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 3rem;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .feature-card {
      background: white;
      padding: 2.5rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      animation: fadeInUp 0.8s ease-out;
    }

    .feature-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 8px 40px rgba(0, 0, 0, 0.15);
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1.5rem;
    }

    .feature-card h3 {
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .feature-card p {
      color: #6b7280;
      line-height: 1.6;
    }

    .cta-section {
      background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
      padding: 4rem 1rem;
      text-align: center;
    }

    .cta-content {
      max-width: 600px;
      margin: 0 auto;
    }

    .cta-content h2 {
      color: white;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .cta-content p {
      color: #d1d5db;
      font-size: 1.125rem;
      margin-bottom: 2.5rem;
    }

    .btn-cta {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      padding: 1.25rem 3rem;
      border: none;
      border-radius: 12px;
      font-weight: 700;
      font-size: 1.125rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-cta:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 40px rgba(37, 99, 235, 0.4);
    }

    @media (max-width: 768px) {
      .hero-section {
        grid-template-columns: 1fr;
        padding: 3rem 1rem;
        text-align: center;
      }
      
      .hero-title {
        font-size: 2.5rem;
      }
      
      .hero-actions {
        flex-direction: column;
        align-items: center;
      }
      
      .btn-primary, .btn-secondary {
        width: 100%;
        max-width: 250px;
      }
      
      .features-grid {
        grid-template-columns: 1fr;
      }
      
      .features-title {
        font-size: 2rem;
      }
      
      .cta-content h2 {
        font-size: 2rem;
      }
    }
  `]
})
export class HomeComponent {
  constructor(private router: Router) {}

  getStarted(): void {
    this.router.navigate(['/register']);
  }

  learnMore(): void {
    // Scroll to features section
    const featuresSection = document.querySelector('.features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}