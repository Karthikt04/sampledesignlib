  gsap.fromTo(
  ".loading-page",
  { opacity: 1 },
  {
    opacity: 0,
    display: "none",
    duration: 1.5,
    delay: 3.5,
  }
);

gsap.fromTo(
  ".logo-name",
  {
    y: 50,
    opacity: 0,
  },
  {
    y: 0,
    opacity: 1,
    duration: 2,
    delay: 0.5,
  }
);


 
  setTimeout(function() {
    window.location.href = "register.html";
  }, 4000); // matches CSS transition time




/* register page */

  document.addEventListener('DOMContentLoaded', () => {
    const password = document.querySelector('#password');
    const form = document.querySelector('#registerForm');

    const togglePassword = document.querySelector('#togglePassword');
const passwordField = document.querySelector('#password');

    (document.querySelector('#togglePassword')).addEventListener('click', function () {
    // 1. Toggle the input type
    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordField.setAttribute('type', type);
    
    // 2. Toggle the icon classes
    // This removes 'fa-eye' and adds 'fa-eye-slash' (or vice versa)
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

    // Form submission animation/logic
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.querySelector('.register-btn');
        
        // Simple button feedback
        btn.innerText = "Creating Account...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            alert("Account created successfully!");
            btn.innerText = "Register";
            btn.style.opacity = "1";
        }, 1500);
    });
});


/* login page */

document.addEventListener('DOMContentLoaded', () => {
    const togglePassword = document.querySelector('#togglePassword');
    const passwordField = document.querySelector('#password');
    const loginForm = document.querySelector('#loginForm');

    // Toggle Password Visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordField.setAttribute('type', type);
        
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Form Submission Animation
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.querySelector('.login-btn');
        
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Logging in...';
        btn.style.pointerEvents = 'none';

        setTimeout(() => {
            btn.style.background = '#28a745';
            btn.innerHTML = '<i class="fas fa-check"></i> Success!';
            
            // Redirect simulation
            setTimeout(() => {
                alert("Welcome back to Scan Nexus!");
            }, 500);
        }, 1500);
    });
});


/* login page */

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop page refresh

    // Get input values
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Dummy correct credentials (you can change)
    let correctEmail = "admin@gmail.com";
    let correctPassword = "123456";

    // Validation
    if (email === correctEmail && password === correctPassword) {
        // Redirect to home page
        window.location.href = "home.html";
    } else {
        // Show error message
        alert("Invalid email or password!");
    }
});






