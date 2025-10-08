import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule

@Component({
  selector: 'app-contactus',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- Add FormsModule here
  template: `
    <div class="contact-container">
      <div class="contact-card">
        <h1>Contact Us</h1>
        <p class="subtitle">We'd love to hear from you! Reach out anytime.</p>

        <div class="contact-info">
          <h3>Contact Info</h3>
          <p>Address: 123 Luxury Street, Dream City</p>
          <p>Phone: +91 98765 43210</p>
          <p>Email: support&#64;hotelbooking.com</p>
          <p>Website: www.hotelbooking.com</p>
        </div>

        <form class="contact-form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Name</label>
            <input type="text" [(ngModel)]="name" name="name" required />
          </div>

          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required />
          </div>

          <div class="form-group">
            <label>Message</label>
            <textarea [(ngModel)]="message" name="message" rows="5" required></textarea>
          </div>

          <button type="submit" class="btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .contact-container {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #8894fcff, #ffc3a0);
      padding: 2rem;
    }

    .contact-card {
      background: white;
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
      width: 200%;
      max-width: 800px;
      animation: fadeIn 0.8s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }

    h1 {
      text-align: center;
      font-size: 3.5rem;
      color: #d63384;
      margin-bottom: 0.5rem;
    }

    .subtitle {
      text-align: center;
      font-size: 2.5rem;
      color: #6c757d;
      margin-bottom: 2rem;
    }

    .contact-info {
      margin-bottom: 2rem;
      background: #ffe0f0;
      padding: 1.5rem;
      border-radius: 15px;
    }

    .contact-info h3 {
      margin-bottom: 1rem;
      color: #d63384;
    }

    .contact-info p {
      margin: 0.5rem 0;
      color: #495057;
      font-weight: 600;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #495057;
    }

    .form-group input,
    .form-group textarea {
      padding: 1rem;
      border-radius: 12px;
      border: 2px solid #ffc3a0;
      font-size: 2rem;
      transition: all 0.2s;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #d63384;
      box-shadow: 0 0 10px rgba(214, 51, 132, 0.3);
    }

    .btn-primary {
      background: linear-gradient(135deg, #d63384, #ff6f91);
      color: white;
      font-size:2rem;
      font-weight: 600;
      padding: 1rem;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.25s;
    }

    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 25px rgba(214, 51, 132, 0.4);
    }

    @media (max-width: 768px) {
      .contact-card {
        padding: 2rem;
      }

      h1 {
        font-size: 3.5rem;
      }

      .subtitle {
        font-size: 3rem;
      }

      .form-group input,
      .form-group textarea {
        font-size: 3rem;
      }

      .btn-primary {
        font-size: 3rem;
        padding: 0.9rem;
      }
    }
  `]
})
export class ContactUsComponent {
  name = '';
  email = '';
  message = '';

  onSubmit() {
    alert('Message sent successfully!');
    this.name = '';
    this.email = '';
    this.message = '';
  }
}
