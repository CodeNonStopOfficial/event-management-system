import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BriefcaseBusiness, Building2, SavePen, ShieldCheck } from "lucide-react";

const onboardingOptions = [
  {
    title: "Admin",
    description:
      "Manage the entire platform, users, organizations, and system settings.",
    icon: ShieldCheck,
    features: ["Platform Control", "User Management", "System Analytics"],
  },
  {
    title: "Manager",
    description:
      "Manage assigned events, registrations, attendees, and operations.",
    icon: BriefcaseBusiness,
    features: ["Event Management", "Attendee Management", "Reports"],
  },
  {
    title: "Organization / Company",
    description:
      "Register your organization, create events, publish landing pages, and manage registrations.",
    icon: Building2,
    features: ["Create Events", "Publish Events", "Manage Registrations"],
  },
];

export default function OnboadingPage() {
  return (
    <>
      <Card className="max-w-fit flex justify-center mx-auto">
        <CardHeader>
          <CardTitle>Welcome to Onboading Section</CardTitle>
          <CardDescription>
            Please Select One Option for Authentication and Authorization
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4">
            {onboardingOptions.map((data, index) => {
              const Icon = data.icon;
              return (
                <div key={index + 1} className="flex flex-row gap-2">
                  <Icon />
                  <h1>{data.title}</h1>
                  <span>{data.description}</span>
                   <div className="flex-col">
                     {data.features.map((data,index)=>(
                        <span key={index+1}>{data}</span>
                     ))}
                   </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
