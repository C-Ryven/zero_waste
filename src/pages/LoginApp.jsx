import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginApp() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [user, setUser] = useState(null); // ✅ Guardar usuario logueado
  const [showPassword, setShowPassword] = useState(false);
  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePassword = (password) =>
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}:$;<>,.?~/-]).{8,}$/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    setEmailError(!isEmailValid);
    setPasswordError(!isPasswordValid);

    if (!isEmailValid || !isPasswordValid) {
      setLoginMessage("Por favor corrige los errores antes de continuar.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3001/login", {
        email,
        password,
      });

      if (res.data.success) {
        const loggedUser = res.data.user;
        setUser(loggedUser); // ✅ Guardar usuario logueado
        setLoginMessage("");

        // 🚀 Redirigir según el rol
        switch (loggedUser.rol) {
          case "ciudadano":
            navigate("/ciudadano");
            break;
          case "admin":
            navigate("/admin");
            break;
          case "conductor":
            navigate("/conductor");
            break;
          default:
            alert("✅ Login exitoso, pero no se reconoce el rol del usuario.");
        }
      } else {
        setLoginMessage("❌ Credenciales incorrectas");
      }
    } catch (error) {
      console.error(error);
      setLoginMessage("⚠️ Error conectando con el servidor.");
    }
  };

  return (
    <div id="loginForm" className="form-container p-6 max-w-md mx-auto bg-white shadow-lg rounded-lg mt-10">
      <div className="form-header text-center mb-6">
        <h1 className="text-2xl font-bold">Bienvenido</h1>
        <p className="text-gray-600">Inicia sesión en tu cuenta</p>
      </div>

      {loginMessage && (
        <div id="loginMessage" className="mb-4 text-red-600 bg-red-50 p-3 rounded">
          {loginMessage}
        </div>
      )}

      {/* ✅ Si el usuario está logueado, mostrar sus datos */}
      {user ? (
        <div className="bg-green-50 border border-green-400 rounded p-4 text-green-800">
          <h2 className="text-xl font-semibold mb-2">Datos del usuario</h2>
          <p><strong>Nombre:</strong> {user.nombre}</p>
          <p><strong>Correo:</strong> {user.email}</p>
          <p><strong>Rol:</strong> {user.rol}</p>
        </div>
      ) : (
        <form id="loginFormElement" onSubmit={handleSubmit}>
          <div className="form-group mb-4">
            <label htmlFor="loginEmail" className="block font-medium mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              id="loginEmail"
              name="email"
              required
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-3 py-2 border rounded ${
                emailError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {emailError && (
              <small id="emailError" className="text-red-600 mt-1">
                Ingresa un correo válido
              </small>
            )}
          </div>

          <div className="form-group mb-6">
            <label htmlFor="loginPassword" className="block font-medium mb-2">
              Contraseña
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                id="loginPassword"
                name="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-3 py-2 pr-10 border rounded ${
                  passwordError ? "border-red-500" : "border-gray-300"
                }`}
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                aria-pressed={showPassword}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6b7280'
                }}
              >
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {showPassword ? (
                    <>
                      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </>
                  ) : (
                    <>
                      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      <path d="M4 4l16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </>
                  )}
                </svg>
              </button>
            </div>
            {passwordError && (
              <small id="passwordError" className="text-red-600 mt-1">
                La contraseña no cumple con los requisitos
              </small>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200"
            id="loginBtn"
          >
            Iniciar Sesión
          </button>
        </form>
      )}

      {!user && (
        <div className="form-footer mt-4 flex flex-col items-start gap-2">
          <a href="/register" className="text-blue-600 hover:underline" aria-label="Registrarse">
            ¿No tienes cuenta? Regístrate
          </a>
          <a
            href="/reset-password"
            className="text-blue-600 hover:underline"
            aria-label="Restablecer contraseña"
          >
            Restablecer contraseña
          </a>
        </div>
      )}
    </div>
  );
}

export default LoginApp;