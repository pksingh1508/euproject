"use client";
import EmployerSection from "@/components/common/EmployerSection";
import RotatingCircle from "@/components/common/RotatingCircle";
import React from "react";

export default function page() {
  const partnerItems = [
    {
      id: "1",
      text: "Visit our Work page to learn how recruitment works and which countries we serve. Email our team to discuss a partnership."
    },
    {
      id: "2",
      text: "We value our partners as integral members of our company, regardless of whether they are new or highly experienced. Our dedicated immigration team is committed to providing comprehensive guidance throughout the entire process, ensuring a seamless and efficient journey for every partner. Your success is our priority, and we are here to support you every step of the way."
    }
  ];
  return (
    <div className="pb-10">
      <EmployerSection
        eyebrow="Partnerships"
        heading="Become a Partner"
        items={partnerItems}
      />
      <RotatingCircle />
    </div>
  );
}
