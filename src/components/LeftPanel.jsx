const LeftPanel = () =>  {
  return (
    <div className="hidden md:flex flex-col justify-between bg-slate-900 text-white p-10">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Welcome Back
        </p>
        <h1 className="text-4xl font-bold mt-4 leading-tight">
          Clean login page with smart password validation
        </h1>
        <p className="text-slate-300 mt-4 text-base leading-7">
          Built with React and Tailwind CSS. This UI checks email format and
          shows live password strength with clear validation rules.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-slate-300 mb-3">Example valid password</p>
        <div className="flex items-center justify-between gap-3">
          <code className="text-lg font-semibold text-emerald-300">SAnc@1</code>
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
            Strong
          </span>
        </div>
      </div>
    </div>
  );
  
}

export default LeftPanel