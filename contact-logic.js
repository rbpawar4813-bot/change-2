import { db } from './firebase-config.js';
import { collection, addDoc } from 'firebase/firestore';
import { createIcons, icons } from 'lucide';
import emailjs from '@emailjs/browser';

const contactForm = document.querySelector('.contact-form');
const submitBtn = contactForm.querySelector('button[type="submit"]');

// EmailJS Credentials
const serviceID = "service_wthvrkg";
const adminTemplateID = "template_80sjcfa";   // Email sent to YOU
const autoReplyTemplateID = "template_l1zivjm"; // Email sent to CLIENT
const publicKey = "n7g2bJGaQ67x1ZNlF";

// Initialize EmailJS
emailjs.init(publicKey);

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Store original button state
    const originalBtnContent = submitBtn.innerHTML;
    
    // Set Loading State
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.style.opacity = '0.7';

    const formData = new FormData(contactForm);
    const formValues = Object.fromEntries(formData.entries());
    
    // Prepare robust parameters for EmailJS
    // We send the email under multiple variable names so your template can definitely find it
    const emailParams = {
        name: formValues.name,
        email: formValues.email,      // Standard
        user_email: formValues.email, // Common alternative
        to_email: formValues.email,   // Explicit target
        reply_to: formValues.email,   // For admin to reply
        subject: formValues.subject,
        message: formValues.message,
        to_name: formValues.name      // For "Hi {{to_name}}" in auto-reply
    };

    // Prepare data object for Firebase
    const messageData = {
      ...formValues,
      timestamp: new Date()
    };

    try {
      // 1. Send BOTH Emails simultaneously using .send() for better control
      await Promise.all([
        emailjs.send(serviceID, adminTemplateID, emailParams),
        emailjs.send(serviceID, autoReplyTemplateID, emailParams)
      ]);

      // 2. Save to Firebase (Backup)
      try {
        await addDoc(collection(db, "messages"), messageData);
      } catch (firebaseError) {
        console.warn("Firebase save failed, but emails were sent:", firebaseError);
      }

      // Success Feedback
      submitBtn.innerHTML = 'Message Sent!';
      submitBtn.style.backgroundColor = '#10b981'; // Green color
      submitBtn.style.borderColor = '#10b981';
      submitBtn.style.color = '#fff';
      
      contactForm.reset();

      // Reset button after 3 seconds
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
        submitBtn.style.color = '';
        submitBtn.style.opacity = '1';
        createIcons({ icons });
      }, 3000);

    } catch (error) {
      console.error("Error sending message: ", error);
      
      // Error Feedback
      submitBtn.innerHTML = 'Failed. Try Again.';
      submitBtn.style.borderColor = '#ef4444'; // Red color
      
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
        submitBtn.style.borderColor = '';
        submitBtn.style.opacity = '1';
        createIcons({ icons });
      }, 3000);
    }
  });
}
