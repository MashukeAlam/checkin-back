import express from "express";

const app = express();
let hitFlag = false;

// Serve the button page at "/"
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Illegal</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #333;
        }

        .container {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 3rem 2rem;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          text-align: center;
          max-width: 400px;
          width: 90%;
          transform: translateY(0);
          transition: all 0.3s ease;
        }

        .container:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        h1 {
          color: #4a5568;
          margin-bottom: 0.5rem;
          font-size: 2rem;
          font-weight: 600;
        }

        .subtitle {
          color: #718096;
          margin-bottom: 2rem;
          font-size: 1rem;
          opacity: 0.8;
        }

        #hitBtn {
          background: linear-gradient(45deg, #ff6b6b, #ee5a52);
          color: white;
          border: none;
          padding: 1rem 2.5rem;
          font-size: 1.2rem;
          font-weight: 600;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
          position: relative;
          overflow: hidden;
          min-width: 140px;
        }

        #hitBtn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(255, 107, 107, 0.4);
          background: linear-gradient(45deg, #ff5252, #e53e3e);
        }

        #hitBtn:active {
          transform: translateY(0);
          box-shadow: 0 5px 15px rgba(255, 107, 107, 0.4);
        }

        #hitBtn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .loading {
          display: none;
          margin-top: 1rem;
        }

        .spinner {
          border: 3px solid #f3f3f3;
          border-top: 3px solid #667eea;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .success-message {
          background: #48bb78;
          color: white;
          padding: 0.8rem 1.5rem;
          border-radius: 10px;
          margin-top: 1rem;
          display: none;
          animation: slideIn 0.5s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .pulse {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
          }
          50% {
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.6);
          }
          100% {
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 2rem 1.5rem;
          }
          
          h1 {
            font-size: 1.5rem;
          }
          
          #hitBtn {
            padding: 0.8rem 2rem;
            font-size: 1rem;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Dream Jim</h1>
        <p class="subtitle">Trigger your local script</p>
        
        <button id="hitBtn" class="pulse">Press</button>
        
        <div class="loading" id="loading">
          <div class="spinner"></div>
        </div>
        
        <div class="success-message" id="successMessage">
          ✨ Hit sent successfully!
        </div>
      </div>

      <script>
        document.getElementById("hitBtn").onclick = async () => {
          const btn = document.getElementById("hitBtn");
          const loading = document.getElementById("loading");
          const successMessage = document.getElementById("successMessage");
          
          // Disable button and show loading
          btn.disabled = true;
          btn.textContent = "Sending...";
          btn.classList.remove("pulse");
          loading.style.display = "block";
          successMessage.style.display = "none";
          
          try {
            await fetch("/hit", { method: "POST" });
            
            // Show success
            loading.style.display = "none";
            successMessage.style.display = "block";
            btn.textContent = "Success!";
            btn.style.background = "linear-gradient(45deg, #48bb78, #38a169)";
            
            // Reset button after 2 seconds
            setTimeout(() => {
              btn.disabled = false;
              btn.textContent = "Hit Me!";
              btn.style.background = "linear-gradient(45deg, #ff6b6b, #ee5a52)";
              btn.classList.add("pulse");
              successMessage.style.display = "none";
            }, 2000);
            
          } catch (error) {
            loading.style.display = "none";
            btn.disabled = false;
            btn.textContent = "Try Again";
            btn.classList.add("pulse");
            alert("Error sending hit. Please try again.");
          }
        };
      </script>
    </body>
    </html>
  `);
});

// Endpoint when button is pressed
app.post("/hit", (req, res) => {
  hitFlag = true;
  res.json({ status: "ok", message: "Hit received" });
});

// Endpoint your local Python script polls
app.get("/check", (req, res) => {
  if (hitFlag) {
    hitFlag = false; // reset after reading
    res.json({ hit: true });
  } else {
    res.json({ hit: false });
  }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
