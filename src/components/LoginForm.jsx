import EmailField from "./EmailField";
import PasswordField from "./PasswordField";

const  LoginForm =  ({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  submitted,
  emailValid,
  isFormValid,
  handleSubmit,
})  => {
    
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <EmailField
        email={email}
        setEmail={setEmail}
        submitted={submitted}
        emailValid={emailValid}
      />

      <PasswordField
        password={password}
        setPassword={setPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        submitted={submitted}
        isFormValid={isFormValid}
      />

      <button
        type="submit"
        className="w-full rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 transition shadow-lg"
      >
        Login
      </button>
    </form>
  );
}

export default LoginForm
