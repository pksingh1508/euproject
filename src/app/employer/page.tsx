import EmployerSection from "@/components/common/EmployerSection";
import RotatingCircle from "@/components/common/RotatingCircle";
import React from "react";

export default function page() {
  const employerItems = [
    {
      id: "1",
      text: "Recruitment involves a one-time fee charged to the employer for the employment of a candidate."
    },
    {
      id: "2",
      text: "Employee leasing is conducted in accordance with the legislation governing temporary work."
    },
    {
      id: "3",
      text: "We offer outsourcing of personnel services, allowing the State to delegate certain tasks within the company to us."
    }
  ];
  return (
    <div className="pb-10">
      <EmployerSection
        eyebrow="For businesses"
        heading="For Employer"
        items={employerItems}
      />
      <RotatingCircle />
    </div>
  );
}
