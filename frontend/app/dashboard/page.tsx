"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import OwnerLayout from "@/components/owner/OwnerLayout";

const statistics = [
  { label: "Total Devices", value: "03", note: "Registered hardware", icon: "devices", color: "text-[#686868]" },
  { label: "Active Warranties", value: "01", note: "Covered under plan", icon: "verified_user", color: "text-[#438D68]" },
  { label: "Expiring Soon", value: "01", note: "Renewal recommended", icon: "schedule", color: "text-[#B27A35]" },
  { label: "Repair Records", value: "01", note: "Logged service visits", icon: "history", color: "text-[#686868]" },
];

const devices = [
  { name: "Device 1", category: "Smartphone", expiry: "-- month ----", status: "Warranty Active", statusStyle: "bg-[#E4F7E9] text-[#32794C]", note: "Invoice verified", icon: "smartphone" },
  { name: "Device 2", category: "Laptop", expiry: "-- month ----", status: "Warranty Expiring Soon", statusStyle: "bg-[#FFF3D4] text-[#9B6A20]", note: "Renewal window open", icon: "laptop" },
  { name: "Device 3", category: "Tablet", expiry: "-- month ----", status: "Warranty Expired", statusStyle: "bg-[#FBE5E5] text-[#B34545]", note: "Out-of-warranty care", icon: "tablet" },
];

const activities = [
  { icon: "description", title: "Invoice uploaded – Device 1", date: "28 December 2026" },
  { icon: "build", title: "Repair record updated – Device 2", date: "19 December 2026" },
  { icon: "verified_user", title: "Warranty information added – Device 3", date: "04 December 2026" },
];

export default function OwnerDashboardPage() {
  const [greeting, setGreeting] = useState("Good morning");
  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      setGreeting(
        hour >= 5 && hour < 12
          ? "Good morning"
          : hour >= 12 && hour < 17
            ? "Good afternoon"
            : "Good evening"
      );};

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <OwnerLayout activePath="/dashboard">
      <div className="mx-auto max-w-[1440px] px-5 py-7 pb-10 sm:px-8 lg:px-10">
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              {greeting}! 👋
            </h1>
            <p className="mt-2 text-sm text-[#777777] sm:text-base">
              Your devices, records and warranties – all in one place.
            </p>
          </div>
          <Link
            href="/devices/new"
            className="inline-flex h-10 w-fit items-center justify-center gap-2 rounded-lg bg-[#111B29] px-5 text-sm font-medium !text-white transition-colors hover:bg-[#263548]">
            <span className="material-symbols-outlined text-lg">add</span>
            Add New Device
          </Link>
        </section>
        <section className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
          {statistics.map((item) => (
            <article
              key={item.label}
              className="rounded-xl border border-[#DEDEDE] bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#555555] sm:text-sm">
                  {item.label}
                </p>
                <span className={`material-symbols-outlined text-lg ${item.color}`}>
                  {item.icon}
                </span>
              </div>
              <p className="mt-2 text-2xl font-semibold">{item.value}</p>
              <p className="mt-1 text-[11px] text-[#777777] sm:text-xs">
                {item.note}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-9">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold">Your Devices</h2>
              <p className="mt-1 text-sm text-[#777777]">
                Everything you own, organised in one place.
              </p>
            </div>
            <Link href="/devices" className="shrink-0 text-sm font-semibold hover:underline">
              View All →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {devices.map((device) => (
              <article
                key={device.name}
                className="rounded-xl border border-[#DEDEDE] bg-white p-4 shadow-sm sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-lg border border-[#E3E3E3] bg-[#F0F0F0]">
                    <span className="material-symbols-outlined text-[38px] text-[#444444]">
                      {device.icon}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <h3 className="min-w-0 text-sm font-semibold sm:text-base">
                        {device.name}
                      </h3>
                      <span className={`w-fit shrink-0 rounded-full px-2 py-1 text-[10px] font-medium sm:text-[11px] ${device.statusStyle}`}>
                        {device.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#777777]">{device.category}</p>
                    <p className="mt-2 text-[11px] text-[#666666]">
                      {device.status === "Warranty Expired" ? "Expired" : "Expires"} {device.expiry}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#DADADA] pt-3">
                  <p className={`text-[11px] ${device.status === "Warranty Expiring Soon" ? "text-[#A2763D]" : "text-[#777777]"}`}>
                    {device.note}
                  </p>
                  <Link href="/devices" className="shrink-0 text-xs font-semibold hover:underline">
                    View Details&nbsp; ›
                  </Link>
                </div>
              </article>
            ))}
            <Link
              href="/devices/new"
              className="flex min-h-[145px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D2D0D0] bg-[#F4F2F2] p-5 text-center transition-colors hover:bg-[#ECEAEA]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6D6D6] bg-white">
                <span className="material-symbols-outlined text-2xl">add</span>
              </span>
              <span className="mt-2 text-sm font-semibold">Add Another Device</span>
              <span className="mt-1 text-xs text-[#777777]">
                Keep all your devices together.
              </span>
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-[#FBF9F9] px-5 pb-8 pt-1 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-[#1B1C1C]">
              Needs Your Attention
            </h2>
            <article className="flex flex-col items-start gap-3 rounded-xl border border-[#E2E2E2] bg-white p-4 sm:flex-row sm:items-center sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3D1] text-[#A77925]">
                <span className="material-symbols-outlined text-xl">warning</span>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">Device</h3>
                <p className="mt-1 text-xs leading-5 text-[#777777]">
                  Your warranty is approaching its expiry date.
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#A77925]">
                  Expiry: -- month ----
                </p>
              </div>
              <Link href="/devices" className="shrink-0 rounded-lg border border-[#D8D8D8] px-4 py-2 text-xs font-medium hover:bg-[#F5F5F5]">
                View Warranty
              </Link>
            </article>

            <article className="mt-3 flex flex-col items-start gap-3 rounded-xl border border-[#E2E2E2] bg-white p-4 sm:flex-row sm:items-center sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F0F0] text-[#555555]">
                <span className="material-symbols-outlined text-xl">description</span>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">Document Vault</h3>
                <p className="mt-1 text-xs leading-5 text-[#777777]">
                  Keep your purchase invoices and warranty documents organised.
                </p>
              </div>
              <Link href="/documents" className="shrink-0 rounded-lg border border-[#D8D8D8] px-4 py-2 text-xs font-medium hover:bg-[#F5F5F5]">
                Open Document Vault
              </Link>
            </article>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#1B1C1C]">
                Recent Activity
              </h2>
              <Link href="/repairs" className="shrink-0 text-xs font-medium text-[#1B1C1C] hover:underline">
                View All Activity
              </Link>
            </div>
            <article className="rounded-xl border border-[#E2E2E2] bg-white px-5 py-5">
              <div className="relative space-y-5">
                <div className="absolute bottom-3 left-[9px] top-3 w-px bg-[#D7D7D7]" />
                {activities.map((activity) => (
                  <div key={activity.title} className="relative flex items-start gap-3">
                    <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E1E1E1] bg-white text-[#666666]">
                      <span className="material-symbols-outlined text-[12px]">
                        {activity.icon}
                      </span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium leading-5 text-[#222222]">
                        {activity.title}
                      </p>
                      <p className="text-[11px] text-[#888888]">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </OwnerLayout>
  );
}