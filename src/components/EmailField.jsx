import { Mail } from "lucide-react";

const  EmailField = ({
  email,
  setEmail,
  submitted,
  emailValid,
}) => {


    // Emai fields are here 


  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Email address
      </label>

      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <input
          type="email"
          placeholder="armory@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full rounded-2xl border pl-12 pr-4 py-3 outline-none transition text-slate-900 ${
            submitted && !emailValid
              ? "border-red-400 ring-2 ring-red-100"
              : "border-slate-200 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          }`}
        />
      </div>

      {submitted && !emailValid && (
        <p className="text-sm text-red-500 mt-2">
          Please enter a valid email address.
        </p>
      )}
    </div>
  );
}

export default EmailField