import Image from "next/image";
import Link from "next/link";
import PasswordInput from "@/components/PasswordInput";
export default function RepairShopSignup() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F7F3F3]">
      <header className="relative z-10 border-b border-[#E5E2E2] bg-white">
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 sm:px-10">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/devora-logo.svg"
              alt="Devora logo"
              width={38}
              height={38}
              priority
            />
            <span className="text-xl font-bold">Devora</span>
          </Link>
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <span className="text-[#555158]">
              Already have an account?
            </span>
            <Link
              href="/login/technician"
              className="rounded-lg border border-[#D9D3D5] px-4 py-2 font-medium hover:bg-[#F7F3F3]">
              Login
            </Link>
          </div>
        </nav>
      </header>

      <div className="relative z-10 mx-auto max-w-[900px] px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let's Get You Started! ✨
          </h1>
          <p className="mt-3 text-sm text-[#555158] sm:text-base">
            Create your Devora account and make device ownership a little simpler.
          </p>
        </div>
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/signup/owner"
            className="rounded-xl border border-[#D0CACE] bg-white p-5 transition hover:border-black">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                I'm a Device Owner 📱
              </h2>
              <span className="h-5 w-5 rounded-full border border-[#C9C5C9]" />
            </div>
            <p className="mt-2 text-sm leading-5 text-[#555158]">
              Keep your devices, warranties, documents, and repair history
              organized in one place.
            </p>
          </Link>
          <div className="rounded-xl border-2 border-black bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                I'm a Technician 🔧
              </h2>
              <span className="material-symbols-outlined text-xl">
                check_circle
              </span>
            </div>
            <p className="mt-2 text-sm leading-5 text-[#555158]">
              Showcase your repair services, connect with device owners, and
              manage incoming enquiries.
            </p>
          </div>
        </div>

        <section className="rounded-2xl border border-[#D0CACE] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-semibold">
              Let's Get You Onboard! 🔧
            </h2>
            <p className="mt-2 text-sm text-[#555158]">
              Bring your repair services to Devora and connect with people who
              need your expertise.
            </p>
          </div>

          <div className="mb-6 h-px bg-[#D9D3D5]" />
          <div className="mb-6">
            <h3 className="mb-4 text-sm font-semibold">
              Choose your technician account type
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/signup/technician/individual"
                className="rounded-xl border border-[#D0CACE] bg-white p-5 transition hover:border-black">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">
                    Individual Technician 🔧
                  </h4>
                  <span className="h-5 w-5 rounded-full border border-[#C9C5C9]" />
                </div>
                <p className="mt-2 text-sm leading-5 text-[#555158]">
                  For independent technicians who provide repair services on
                  their own.
                </p>
              </Link>
              <div className="rounded-xl border-2 border-black bg-white p-5">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">
                    Repair Shop 🛠️
                  </h4>
                  <span className="material-symbols-outlined text-xl">
                    check_circle
                  </span>
                </div>
                <p className="mt-2 text-sm leading-5 text-[#555158]">
                  For repair businesses that want to showcase their services
                  and connect with customers.
                </p>
              </div>
            </div>
          </div>

          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="full-name" className="mb-2 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="full-name"
                  type="text"
                  placeholder="Enter your full name"
                  className="h-11 w-full rounded-lg border border-[#D0CACE] px-4 text-sm outline-none focus:border-black"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  className="h-11 w-full rounded-lg border border-[#D0CACE] px-4 text-sm outline-none focus:border-black"/>
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your contact number"
                  className="h-11 w-full rounded-lg border border-[#D0CACE] px-4 text-sm outline-none focus:border-black"/>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="shop-name" className="mb-2 block text-sm font-medium">
                  Repair Shop Name
                </label>
                <input
                  id="shop-name"
                  type="text"
                  placeholder="Enter your shop name"
                  className="h-11 w-full rounded-lg border border-[#D0CACE] px-4 text-sm outline-none focus:border-black"/>
              </div>
              <div>
                <label htmlFor="shop-address" className="mb-2 block text-sm font-medium">
                  Shop Address / Location
                </label>
                <input
                  id="shop-address"
                  type="text"
                  placeholder="Enter your shop address"
                  className="h-11 w-full rounded-lg border border-[#D0CACE] px-4 text-sm outline-none focus:border-black"/>
              </div>
            </div>
            <div>
              <label className="mb-3 block text-sm font-medium">
                Primary Repair Categories
              </label>
              <div className="flex flex-wrap gap-x-7 gap-y-3">
                {["Mobile Phones", "Laptops", "Tablets", "Other"].map(
                  (category) => (
                    <label
                      key={category}
                      className="flex items-center gap-2 text-sm text-[#555158]">
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-black"/>
                      {category}
                    </label>
                  ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium">
                  Password
                </label>
                <PasswordInput
                  id="password"
                  placeholder="Create a password"/>
                <p className="mt-2 text-xs text-[#656168]">
                  At least 8 characters with a number or symbol.
                </p>
              </div>
              <div>
                <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium">
                  Confirm Password
                </label>
                <PasswordInput
                  id="confirm-password"
                  placeholder="Re-enter your password"/>
              </div>
            </div>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-black"/>
              <span>
                I agree to the Terms and Conditions &amp;{" "}
                <Link href="#" className="underline">
                  Privacy Policy
                </Link>
              </span>
            </label>
            <button
              type="button"
              disabled
              className="h-12 w-full rounded-lg bg-black text-sm font-semibold text-white">
              Register My Repair Shop
            </button>
          </form>
          <div className="mt-5 border-t border-[#D9D3D5] pt-4 text-sm text-[#656168]">
            Your skills deserve to be discovered. Let's get you connected. 🔧
          </div>
        </section>
      </div>
    </main>
  );
}