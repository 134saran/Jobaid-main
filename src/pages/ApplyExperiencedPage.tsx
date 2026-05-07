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

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const formDataToSend = new FormData();

  formDataToSend.append("name", formData.name);
  formDataToSend.append("email", formData.email);
  formDataToSend.append("phone", formData.phone);
  formDataToSend.append("totalExperience", formData.totalExperience);
  formDataToSend.append("currentCompany", formData.currentCompany);
  formDataToSend.append("currentCTC", formData.currentCTC);
  formDataToSend.append("expectedCTC", formData.expectedCTC);
  formDataToSend.append("noticePeriod", formData.noticePeriod);
  formDataToSend.append("skills", formData.skills);
  formDataToSend.append("location", formData.location);

  // 👇 THIS PART IS VERY IMPORTANT
  const fileInput = document.querySelector(
    'input[name="resume"]'
  ) as HTMLInputElement;

  if (fileInput?.files?.[0]) {
    formDataToSend.append("resume", fileInput.files[0]);
  }

  await fetch("http://localhost:5000/send-application", {
    method: "POST",
    body: formDataToSend,
  });

  alert("Application sent!");
};

  return (
    <Layout>
      <div className="container-custom py-16 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Experienced Application Form
        </h1>

<form 
  action="https://api.web3forms.com/submit" 
  method="POST"
  encType="multipart/form-data"
  className="space-y-6"
>
  <input type="hidden" name="access_key" value="7e0eb7ea-6841-429a-ae6d-d88b447e7aa7" />

          <Input name="name" placeholder="Full Name" onChange={handleChange} required />
          <Input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
          <Input name="phone" placeholder="Phone Number" onChange={handleChange} required />

          <Input name="totalExperience" placeholder="Total Experience (in years)" onChange={handleChange} required />
          <Input name="currentCompany" placeholder="Current Company" onChange={handleChange} required />
          <Input name="currentCTC" placeholder="Current CTC" onChange={handleChange} required />
          <Input name="expectedCTC" placeholder="Expected CTC" onChange={handleChange} required />
          <Input name="noticePeriod" placeholder="Notice Period" onChange={handleChange} required />

          <Textarea name="skills" placeholder="Technical Skills" onChange={handleChange} required />
          <Input name="location" placeholder="Preferred Location" onChange={handleChange} required />

  <div>
    <label>Upload Resume</label>
    <input
      type="file"
      name="resume"
      accept=".pdf,.doc,.docx"
      required
      className="w-full border rounded-lg p-3"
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