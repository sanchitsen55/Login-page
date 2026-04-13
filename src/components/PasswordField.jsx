import { Eye, EyeOff, Lock } from "lucide-react";

const PasswordField = ({
  password,
  setPassword,
  showPassword,
  setShowPassword,
  submitted,
  isFormValid,
}) => {
    // passwrods fields are here
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Password
      </label>

      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`w-full rounded-2xl border pl-12 pr-12 py-3 outline-none transition text-slate-900 ${
            submitted && !isFormValid
              ? "border-red-400 ring-2 ring-red-100"
              : "border-slate-200 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          }`}

        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}

export default PasswordField