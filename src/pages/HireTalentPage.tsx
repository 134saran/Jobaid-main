import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function HireTalentPage() {

  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    jobRole: "",
    department: "",
    requirements: "",
    skills: "",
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

    const phoneNumber = "919962245383";

    const message = `
New Employer Hiring Request

Company Name: ${formData.companyName}
Contact Person: ${formData.contactPerson}
Email: ${formData.email}
Phone: ${formData.phone}

Job Role: ${formData.jobRole}
Department: ${formData.department}

Requirements:
${formData.requirements}

Technical Skills:
${formData.skills}

⚠ Please attach job description file in this chat if needed.
    `;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.location.href = whatsappURL;
  };

  return (
    <Layout>
      <div className="container-custom py-16 max-w-2xl">
        <h1 className="heading-2 mb-8 text-center">Hire Talent</h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <Input name="companyName" placeholder="Company Name" onChange={handleChange} required />
          <Input name="contactPerson" placeholder="Contact Person Name" onChange={handleChange} required />
          <Input name="email" type="email" placeholder="Official Email" onChange={handleChange} required />
          <Input name="phone" placeholder="Phone Number" onChange={handleChange} required />
          <Input name="jobRole" placeholder="Job Role" onChange={handleChange} required />
          <Input name="department" placeholder="Department" onChange={handleChange} required />

          <Textarea name="requirements" placeholder="Job Requirements" onChange={handleChange} required />
          <Textarea name="skills" placeholder="Technical Skills (Java, React, Python...)" onChange={handleChange} required />

          <div>
            <label className="block mb-2 font-medium">
              Upload Job Description (Optional)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Hiring Request
          </Button>

        </form>
      </div>
    </Layout>
  );
}