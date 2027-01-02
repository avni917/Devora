"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import OwnerLayout from "@/components/owner/OwnerLayout";

const devices = [
  {
    id: 1,
    name: "Device 1",
    category: "Smartphone",
    brand: "OnePlus",
    model: "CPH2573",
    details: "256GB · Emerald Forest",
    purchaseDate: "-- month ----",
    warranty: "Warranty Active",
    warrantyDate: "-- month ----",
    note: "1 document available",
    icon: "smartphone",
    status: "active",
  },
  {
    id: 2,
    name: "Device 2",
    category: "Laptop",
    brand: "ASUS",
    model: "FA507",
    details: "Ryzen 7 · 16GB RAM",
    purchaseDate: "-- month ----",
    warranty: "Warranty Expiring Soon",
    warrantyDate: "-- month ----",
    note: "Expires soon",
    icon: "laptop",
    status: "expiring",
  },
  {
    id: 3,
    name: "Device 3",
    category: "Tablet",
    brand: "Samsung",
    model: "Galaxy Tab S9",
    details: "128GB",
    purchaseDate: "-- month ----",
    warranty: "Warranty Expired",
    warrantyDate: "-- month ----",
    note: "1 repair record logged",
    icon: "tablet",
    status: "expired",
  },];

const filters = [
  { label: "All Devices", category: "all" },
  { label: "Smartphones", category: "Smartphone" },
  { label: "Laptops", category: "Laptop" },
  { label: "Tablets", category: "Tablet" },
  { label: "Audio & Accessories", category: "other" },
];

const statusStyles = {
  active: "bg-[#E7F5EC] text-[#398454]",
  expiring: "bg-[#FFF3DF] text-[#B77928]",
  expired: "bg-[#FCE9E8] text-[#C45C55]",
};

export default function MyDevicesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("recent");
  const filteredDevices = useMemo(() => {
    const result = devices.filter((device) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        device.name.toLowerCase().includes(query) ||
        device.brand.toLowerCase().includes(query) ||
        device.category.toLowerCase().includes(query) ||
        device.model.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "other"
          ? !["Smartphone", "Laptop", "Tablet"].includes(device.category)
          : device.category === activeFilter);

      return matchesSearch && matchesFilter;
    });
    if (sortOrder === "alphabetical") {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortOrder === "oldest") {
      return [...result].reverse();
    }
    return result;
  }, [activeFilter, searchQuery, sortOrder]);

  const getFilterCount = (category: string) => {
    if (category === "all") return devices.length;
    if (category === "other") {
      return devices.filter(
        (device) => !["Smartphone", "Laptop", "Tablet"].includes(device.category)
      ).length;
    }
    return devices.filter((device) => device.category === category).length;
  };

  return (
    <OwnerLayout
      activePath="/devices"
      searchQuery={searchQuery}
      onSearch={setSearchQuery}
      searchPlaceholder="Search your devices...">
      <div className="mx-auto min-h-[calc(100vh-140px)] max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        {/* Page heading */}
        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              My Devices
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#737373]">
              Manage your devices, monitor warranties, and keep essential
              details in one place.
            </p>
          </div>
          <Link
            href="/devices/new"
            className="flex h-10 w-fit items-center gap-2 rounded-lg bg-[#111B29] px-5 text-sm font-medium text-white transition-colors hover:bg-[#263548]">
            <span className="material-symbols-outlined text-lg">add</span>
            Add New Device
          </Link>
        </section>

        <section className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#E5E2E2] pb-5">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.category;
            return (
              <button
                key={filter.category}
                type="button"
                onClick={() => setActiveFilter(filter.category)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:px-4 ${
                  isActive
                    ? "border-[#111B29] bg-[#111B29] text-white"
                    : "border-[#E5E2E2] bg-white text-[#666666] hover:border-[#999999] hover:text-[#1B1C1C]"
                }`}>
                {filter.label}
                <span className={`ml-2 ${isActive ? "text-white/70" : "text-[#999999]"}`}>
                  ({getFilterCount(filter.category).toString().padStart(2, "0")})
                </span>
              </button>
            );
          })}
        </section>

        <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#333333]">
            Your Registered Devices
            <span className="ml-2 text-xs font-normal text-[#888888]">
              ({filteredDevices.length.toString().padStart(2, "0")})
            </span>
          </p>
          <div className="flex items-center gap-2 text-xs text-[#737373]">
            <span className="material-symbols-outlined text-[17px]">
              sort
            </span>
            <label htmlFor="device-sort">Sort by:</label>
            <select
              id="device-sort"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className="cursor-pointer bg-transparent font-medium text-[#333333] outline-none">
              <option value="recent">Recently Added</option>
              <option value="oldest">Oldest Added</option>
              <option value="alphabetical">Name (A–Z)</option>
            </select>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredDevices.map((device) => (
            <article
              key={device.id}
              className="rounded-xl border border-[#E5E2E2] bg-white p-4 transition-all duration-200 hover:border-[#C9C4C4] hover:shadow-sm sm:p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-lg bg-[#F1EEEE]">
                  <span className="material-symbols-outlined text-[46px] text-[#777777]">
                    {device.icon}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="font-display text-base font-semibold text-[#1B1C1C] sm:text-lg">
                        {device.name}
                      </h2>
                      <p className="mt-1 text-xs text-[#888888]">
                        {device.category} · {device.brand}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold ${
                        statusStyles[device.status as keyof typeof statusStyles]
                      }`}>
                      {device.warranty}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-[#737373]">
                    {device.details}
                  </p>
                  <p className="mt-1 text-xs text-[#737373]">
                    Model: {device.model}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEEEEE] pt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#999999]">
                    Warranty expiry
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#555555]">
                    {device.warrantyDate}
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      device.status === "expiring"
                        ? "text-[#B77928]"
                        : device.status === "expired"
                          ? "text-[#C45C55]"
                          : "text-[#777777]"
                    }`}>
                    {device.note}
                  </p>
                </div>

                <Link
                  href={`/devices/${device.id}`}
                  className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#1B1C1C] hover:text-[#737373]"
                >
                  View Details
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          ))}

          {activeFilter === "all" && searchQuery.trim() === "" && (
            <Link
              href="/devices/new"
              className="flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D8D3D3] bg-[#F7F4F4] p-5 text-center transition-colors hover:border-[#999999] hover:bg-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6D6D6] bg-white">
                <span className="material-symbols-outlined text-2xl text-[#555555]">
                  add
                </span>
              </span>
              <span className="mt-3 text-sm font-semibold text-[#333333]">
                Add Another Device
              </span>

              <span className="mt-1 text-xs text-[#777777]">
                Keep all your devices together.
              </span>
            </Link>
          )}
        </section>

        {filteredDevices.length === 0 && (
          <div className="mt-5 rounded-xl border border-dashed border-[#D8D3D3] bg-white px-5 py-16 text-center">
            <span className="material-symbols-outlined text-[42px] text-[#A5A0A0]">
              devices
            </span>
            <h2 className="mt-3 font-display text-lg font-semibold">
              No devices found
            </h2>
            <p className="mt-1 text-sm text-[#888888]">
              Try another search or select a different category.
            </p>
          </div>
        )}
      </div>
    </OwnerLayout>
  );
}