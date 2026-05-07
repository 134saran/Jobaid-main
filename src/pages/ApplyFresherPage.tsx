import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ApplyExperiencedPage() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    totalExperience: "",
    currentCompany: "",
    currentCTC: "",
    expectedCTC: "",
    noticePeriod: "",
    skills: "",
    location: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
          
    const phoneNumber = "919962245383"; // your WhatsApp number (no +)

    const message = `
New Fresher Application for Jobaid Consulting

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Total Experience: ${formData.totalExperience} years
Current Company: ${formData.currentCompany}
Current CTC: ${formData.currentCTC}
Expected CTC: ${formData.expectedCTC}
Notice Period: ${formData.noticePeriod}
Skills: ${formData.skills}
Preferred Location: ${formData.location}
⚠ Please attach your resume in this chat.

    `;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.location.href = whatsappURL;
  };

  return (
    <Layout>
      <div className="container-custom py-16 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Fresher Application Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <Input name="name" placeholder="Full Name" onChange={handleChange} required />
          <Input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
          <Input name="phone" placeholder="Phone Number" onChange={handleChange} required />

          <Input name="qualification" placeholder="Qualification" onChange={handleChange} required />
          <Input name="college" placeholder="College Name" onChange={handleChange} required />
          <Input name="graduationYear" placeholder="Graduation Year" onChange={handleChange} required />

          <Textarea name="skills" placeholder="Technical Skills" onChange={handleChange} required />
          <Input name="location" placeholder="Preferred Location" onChange={handleChange} required />

          <div>
            <label className="block mb-2 font-medium">Upload Resume</label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Application
          </Button>

        </form>
      </div>
    </Layout>
  );
}