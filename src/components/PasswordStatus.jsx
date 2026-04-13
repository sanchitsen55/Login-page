import { CheckCircle2, XCircle } from "lucide-react";

const  PasswordStatus = ({
  password,
  passwordChecks,
  passwordStrength,
}) => {
  if (!password) {
    return (
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm leading-6 text-slate-600">
          Password must be at least 6 characters and include uppercase,
          lowercase, and special character.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-semibold text-slate-900">Password status</h3>
        <span className={`text-sm font-semibold ${passwordStrength.style}`}>
          {passwordStrength.text}
        </span>
      </div>

      <div className="space-y-3">
        {passwordChecks.map((item) => (
          <div key={item.label} className="flex items-center gap-3 text-sm">
            {item.valid ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : (
              <XCircle className="h-4 w-4 text-slate-400" />
            )}
            <span className={item.valid ? "text-slate-700" : "text-slate-500"}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PasswordStatus