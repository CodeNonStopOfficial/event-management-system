
import Link from "next/link";
import {
  ShieldCheck,
  BriefcaseBusiness,
  Building2,
  ArrowRight,
  CalendarDays,
  Sparkles,
} from "lucide-react";

const onboardingOptions = [
  {
    title: "Admin",
    description:
      "Manage the entire platform, users, organizations, and system settings.",
    icon: ShieldCheck,
    href: "/admin/login",
    features: ["Platform Control", "User Management", "System Analytics"],
  },
  {
    title: "Manager",
    description:
      "Manage assigned events, registrations, attendees, and event operations.",
    icon: BriefcaseBusiness,
    href: "/manager/login",
    features: ["Event Management", "Attendee Management", "Reports"],
  },
  {
    title: "Organization / Company",
    description:
      "Register your organization, create events, publish landing pages, and manage registrations.",
    icon: Building2,
    href: "/organization/register",
    features: ["Create Events", "Publish Events", "Manage Registrations"],
  },
];

export default function OnboadingProcessPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-medium text-indigo-600 shadow-sm">
            <Sparkles size={16} />
            Welcome to EventFlow
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            How would you like to
            <span className="block text-indigo-600">
              get started?
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Select your account type to continue. Choose the option
            that best describes your role in our event management platform.
          </p>
        </div>

        {/* Account Types */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {onboardingOptions.map((option) => {
            const Icon = option.icon;

            return (
              <div
                key={option.title}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  {option.title}
                </h2>

                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-500">
                  {option.description}
                </p>

                <div className="my-6 space-y-3">
                  {option.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <Link
                    href={option.href}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600"
                  >
                    Continue
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={17} />
            Everything you need to organize successful events.
          </div>

          <p className="text-xs text-slate-400">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </main>
  );
}
