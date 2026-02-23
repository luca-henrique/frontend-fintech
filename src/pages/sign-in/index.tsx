export default function Login() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex items-stretch font-display">
      {/* Left Pane: Brand & Marketing (40% width) */}
      <div className="hidden lg:flex lg:w-[40%] bg-primary relative flex-col justify-between p-12 overflow-hidden">
        {/* Background Decorative Elements */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        ></div>
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="bg-white rounded-lg p-2 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-primary text-3xl font-bold">
              shield
            </span>
          </div>
          <h1 className="text-white text-2xl font-extrabold tracking-tight">
            PaySecure
          </h1>
        </div>

        <div className="relative z-10 flex flex-col gap-6 max-w-md">
          <h2 className="text-white text-5xl font-extrabold leading-[1.15] tracking-tight">
            Segurança em suas transações.
          </h2>
          <p className="text-white/80 text-lg font-medium leading-relaxed">
            Empowering global commerce through secure, seamless payments. Join
            thousands of businesses scaling globally.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4">
          <div
            className="p-5 rounded-xl flex flex-col gap-3"
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-400 font-bold">
                check_circle
              </span>
              <h3 className="text-white font-bold text-sm">
                Segurança bancária
              </h3>
            </div>
            <p className="text-white/70 text-xs leading-normal">
              256-bit encryption for every transfer made on our platform.
            </p>
          </div>
          <div
            className="p-5 rounded-xl flex flex-col gap-3"
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-400 font-bold">
                public
              </span>
              <h3 className="text-white font-bold text-sm">Cobertura global</h3>
            </div>
            <p className="text-white/70 text-xs leading-normal">
              Aceite pagamentos de 180+ países com opções de pagamento local.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-white dark:bg-background-dark p-8 md:p-12 lg:p-20 justify-center items-center">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="lg:hidden flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary text-3xl font-bold">
              shield
            </span>
            <h1 className="text-slate-900 dark:text-white text-xl font-bold">
              PaySecure
            </h1>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">
              Bem-vindo de volta
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Faça login para gerenciar suas transações.
            </p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-5">
            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-slate-400 text-xl">
                  mail
                </span>
                <input
                  className="w-full pl-12 pr-4 h-14 rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                  placeholder="e.g. name@company.com"
                  type="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <a
                  className="text-xs font-bold text-primary hover:underline"
                  href="#"
                >
                  Recuperar senha
                </a>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-slate-400 text-xl">
                  lock
                </span>
                <input
                  className="w-full pl-12 pr-4 h-14 rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary/20"
                id="remember"
                type="checkbox"
              />
              <label
                className="text-sm font-medium text-slate-600 dark:text-slate-400 select-none"
                htmlFor="remember"
              >
                Lembre-se de mim
              </label>
            </div>

            <button
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-md shadow-primary/20 transition-all flex items-center justify-center gap-2 mt-2"
              type="button"
            >
              <span>Entrar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
