import { useMemo, useState } from "react";
import LoginForm from "../LoginForm";
import PasswordStatus from "../PasswordStatus";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);


  //validations
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const hasMinLength = password.length >= 6;

// Pass check

  const passwordChecks = [
    { label: "At least 6 characters", valid: hasMinLength },
    { label: "One uppercase letter", valid: hasUppercase },
    { label: "One lowercase letter", valid: hasLowercase },
    { label: "One special character", valid: hasSpecial },
  ];

  const passedChecks = passwordChecks.filter((item) => item.valid).length;

  const passwordStrength = useMemo(() => {
    if (!password) {
      return { text: "Enter password", style: "text-slate-400" };
    }

    if (passedChecks <= 1) {
      return { text: "Weak password", style: "text-red-500" };
    }

    if (passedChecks <= 3) {
      return { text: "Medium password", style: "text-yellow-500" };
    }

    return { text: "Strong password", style: "text-green-600" };
  }, [password, passedChecks]);

  const isFormValid = emailValid && passwordChecks.every((item) => item.valid);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!isFormValid) return;

    alert(`Login successful\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Login</h2>
          <p className="mt-2 text-slate-500">
            Enter your credentials to continue.
          </p>
        </div>

        <LoginForm
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          submitted={submitted}
          emailValid={emailValid}
          isFormValid={isFormValid}
          handleSubmit={handleSubmit}
        />

        <PasswordStatus
          password={password}
          passwordChecks={passwordChecks}
          passwordStrength={passwordStrength}
        />
      </div>
    </div>
  );
}