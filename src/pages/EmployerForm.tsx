import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

export default function EmployerForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    website: "",
    location: "",
    address: "",
    position: "",
    salary: "",
    experience: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneNumber = "919962245383"; // 91 + 9962245383

    const message = `
New Employer Hiring Request

Contact Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Company Name: ${formData.companyName}
Website: ${formData.website}
Location: ${formData.location}
Address: ${formData.address}

Position: ${formData.position}
Expected Salary: ${formData.salary}
Experience Required: ${formData.experience}

Job Description:
${formData.description}

⚠ Please attach job description file in this chat if needed.
    `;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.location.href = whatsappURL;
  };

  return (
    <Layout>
      <section className="section-padding bg-muted">
        <div className="container-custom max-w-3xl">

          <div className="text-center mb-12">
            <h1 className="heading-2 mb-4">
              Employer <span className="text-gradient">Hiring Form</span>
            </h1>
            <p className="text-muted-foreground">
              Share your requirements and our team will get back to you shortly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-2xl shadow-soft p-8 space-y-6">

            <input name="name" onChange={handleChange} required placeholder="Your Name *" className="form-input" />
            <input name="email" type="email" onChange={handleChange} required placeholder="Your Email *" className="form-input" />
            <input name="phone" type="tel" onChange={handleChange} required placeholder="Phone Number *" className="form-input" />
            <input name="companyName" onChange={handleChange} required placeholder="Company Name *" className="form-input" />
            <input name="website" type="url" onChange={handleChange} placeholder="Company Website" className="form-input" />
            <input name="location" onChange={handleChange} required placeholder="Location *" className="form-input" />
            <textarea name="address" rows={3} onChange={handleChange} placeholder="Company Address (Optional)" className="form-textarea" />
            <input name="position" onChange={handleChange} required placeholder="Position Name *" className="form-input" />
            <input name="salary" onChange={handleChange} placeholder="Expected Salary" className="form-input" />
            <input name="experience" onChange={handleChange} required placeholder="Experience Required *" className="form-input" />
            <textarea name="description" rows={4} onChange={handleChange} placeholder="Job Description (Optional)" className="form-textarea" />

            <div>
              <label className="block mb-2 font-medium">
                Upload Job Description Brief (Optional)
              </label>
              <input type="file" className="block w-full text-sm" />
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full">
              Submit Hiring Request
            </Button>

          </form>
        </div>
      </section>
    </Layout>
  );
}