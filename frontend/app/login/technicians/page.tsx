import Image from "next/image";
import Link from "next/link";
export default function TechnicianLoginPage() {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">

      <section className="relative flex min-h-[720px] flex-col justify-between bg-[#F7F3F3] px-7 py-8 sm:px-12 lg:min-h-screen lg:px-12 xl:px-16">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/devora-logo.svg"
              alt="Devora"
              width={30}
              height={30}
              priority
            />
            <span className="text-lg font-bold">Devora</span>
          </Link>
          <span className="rounded-full border border-[#D9D3D5] bg-white px-3 py-1 text-[10px] text-[#555158]">
            Device Intelligence
          </span>
        </div>
        <div className="mx-auto w-full max-w-[500px] py-14 lg:py-0">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1B1C1C] sm:text-4xl">
            Good to Have You Back! 🔧
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#656168]">
            Ready to get back to fixing, helping, and keeping devices running?
          </p>
          <div className="mt-8 rounded-xl border border-[#DCD6D8] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F2F2]">
                  <span className="material-symbols-outlined text-xl">
                    build
                  </span>
                </div>
                <div>
                  <h2 className="text-xs font-semibold">
                    Technician Workspace
                  </h2>
                  <p className="font-mono text-[9px] tracking-wide text-[#77727A]">
                    SERVICE-HUB · LIVE
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#F0EEEE] px-3 py-1 text-[10px] font-medium text-[#444444]">
                Verified
              </span>
            </div>
            <div className="my-4 h-px bg-[#EAE6E7]" />
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-[#F7F4F4] p-3">
                <p className="text-[10px] text-[#77727A]">Enquiries</p>
                <p className="mt-1 text-xs font-semibold">6 New</p>
              </div>
              <div className="rounded-lg bg-[#F7F4F4] p-3">
                <p className="text-[10px] text-[#77727A]">Active Jobs</p>
                <p className="mt-1 text-xs font-semibold">3 Open</p>
              </div>
              <div className="rounded-lg bg-[#F7F4F4] p-3">
                <p className="text-[10px] text-[#77727A]">Rating</p>
                <p className="mt-1 text-xs font-semibold">4.9 ★</p>
              </div>
            </div>
          </div>
          <p className="mt-5 text-xs leading-6 text-[#656168]">
            Manage your repair enquiries, showcase your services, and stay
            connected with device owners.
          </p>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9D3D5] pt-4 text-[10px] text-[#77727A]">
          <span>
            Brand-independent device care &amp; repair intelligence.
          </span>
          <span>Devora Platform</span>
        </footer>
      </section>
      <section className="flex min-h-[650px] items-center justify-center bg-white px-7 py-14 sm:px-12 lg:min-h-screen lg:px-12 xl:px-16">
        <div className="w-full max-w-[450px]">
          <div className="mb-5">
            <p className="mb-2 text-[10px] text-[#555158]">
              Select your role
            </p>
            <div className="grid grid-cols-2 rounded-lg border border-[#D9D3D5] bg-[#F5F2F2] p-1">
              <Link
                href="/login/owner"
                className="rounded-md px-2 py-2.5 text-center text-xs text-[#555158] hover:bg-white">
                Device Owner 📱
              </Link>
              <div className="rounded-md border border-[#D9D3D5] bg-white px-2 py-2.5 text-center text-xs font-medium shadow-sm">
                Technician 🔧
              </div>
            </div>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Sign in to your account
          </h2>
          <p className="mt-1 text-xs leading-5 text-[#656168]">
            Enter your registered email to access your repair workspace.
          </p>
          <form className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="technician-email"
                className="mb-2 block text-[11px] font-medium">
                Email Address
              </label>
              <input
                id="technician-email"
                type="email"
                placeholder="Enter your registered email"
                className="h-10 w-full rounded-md border border-[#D9D3D5] px-3 text-xs outline-none focus:border-black"
              />
            </div>
            <div>
              <label
                htmlFor="technician-password"
                className="mb-2 block text-[11px] font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  id="technician-password"
                  type="password"
                  placeholder="Enter your password"
                  className="h-10 w-full rounded-md border border-[#D9D3D5] px-3 pr-10 text-xs outline-none focus:border-black"/>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-base text-[#555158]">
                  visibility
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 text-[10px]">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-3 w-3 accent-black"
                />
                Remember Me
              </label>
              <Link href="#" className="font-medium hover:underline">
                Forgot Password?
              </Link>
            </div>
            <button
              type="button"
              disabled
              className="h-10 w-full rounded-md bg-black text-xs font-semibold text-white">
              Login to Your Workspace
            </button>
          </form>
          <p className="mt-6 text-center text-[11px] text-[#656168]">
            New to Devora?{" "}
            <Link
              href="/signup/technician/individual"
              className="font-semibold text-[#1B1C1C] hover:underline"
            >
              Join as a Technician
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}