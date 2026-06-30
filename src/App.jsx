// import { useState } from 'react';
// import './index.css';

// function App() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Determine the route based on your backend setup in UserRoutes.js
    
//     const endpoint = isLogin ? '/pages/login' : '/pages/register';
    
//     console.log(`Ready to submit to backend ${endpoint} with:`, formData);
    
    
//     // Assuming your backend runs on port 5000
//     try {
//       const response = await fetch(`http://localhost:8888${endpoint}`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         // Only send username if it's a signup request
//         body: JSON.stringify(
//           isLogin 
//             ? { email: formData.email, password: formData.password } 
//             : formData
//         ),
//       });
      
//       const data = await response.json();
//       if (response.ok) {
//         console.log("Success:", data);
//         // Handle successful login/signup (e.g., save token, redirect)
//       } else {
//         console.error("Error from server:", data.message);
//       }
//     } catch (error) {
//       console.error("Network error:", error);
//     }
    
//   };

//   return (
//     <div className="auth-container">
//       <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
      
//       <form onSubmit={handleSubmit}>
//         {!isLogin && (
//           <div className="form-group">
//             <label htmlFor="username">Username</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               placeholder="Enter your username"
//               required
//             />
//           </div>
//         )}
        
//         <div className="form-group">
//           <label htmlFor="email">Email</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Enter your email"
//             required
//           />
//         </div>
        
//         <div className="form-group">
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             placeholder="Enter your password"
//             required
//           />
//         </div>
        
//         <button type="submit" className="btn">
//           {isLogin ? 'Login' : 'Sign Up'}
//         </button>
//       </form>
      
//       <p className="toggle-text">
//         {isLogin ? "Don't have an account?" : "Already have an account?"}
//         <span onClick={() => setIsLogin(!isLogin)}>
//           {isLogin ? 'Sign Up' : 'Login'}
//         </span>
//       </p>
//     </div>
//   );
// }

// export default App;





import { useState } from 'react';
import './index.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  
  // NEW: State to track success or error messages
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear the message when the user starts typing again
    if (statusMessage.text) {
      setStatusMessage({ type: '', text: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage({ type: '', text: '' }); // Clear old messages on new submit
    
    const endpoint = isLogin ? '/pages/login' : '/pages/register'; 
    
    try {
      const response = await fetch(`http://localhost:8888${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          isLogin 
            ? { email: formData.email, password: formData.password } 
            : formData
        ),
      });
      
      // Robust check: handles both JSON and plain text responses from your backend
      let data;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const textResponse = await response.text();
        data = { msg: textResponse }; // Wrap plain text in a message object
      }

      if (response.ok) {
        // Success! Show green message
        setStatusMessage({ 
          type: 'success', 
          text: data.msg || (isLogin ? 'Login successful!' : 'Registered successfully!') 
        });
        
        // Optional: If they just signed up, switch to the login tab after 2 seconds
        if (!isLogin) {
          setTimeout(() => {
            setIsLogin(true);
            setStatusMessage({ type: '', text: '' });
          }, 2000);
        }
      } else {
        // Error! Show red message (e.g., Invalid Password, User not found)
        setStatusMessage({ 
          type: 'error', 
          text: data.msg || 'Invalid credentials or an error occurred.' 
        });
      }
    } catch (error) {
      console.error("Network error:", error);
      setStatusMessage({ type: 'error', text: 'Cannot connect to server.' });
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
      
      {/* NEW: Conditionally render the alert box if there is a message */}
      {statusMessage.text && (
        <div className={`alert alert-${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>
        
        <button type="submit" className="btn">
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>
      
      <p className="toggle-text">
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <span onClick={() => {
          setIsLogin(!isLogin);
          setStatusMessage({ type: '', text: '' }); // Clear message on switch
        }}>
          {isLogin ? 'Sign Up' : 'Login'}
        </span>
      </p>
    </div>
  );
}

export default App;