import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from "react";
import { MapPin, DollarSign, Briefcase } from 'lucide-react';
import { useNavigate } from "react-router-dom";

export default function JobSeekersPage() {

  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

useEffect(() => {
  fetch("https://jobaid-main-1.onrender.com/api/fresher-jobs")
    .then((res) => res.json())
    .then((data) => setFresherJobs(data));

  fetch("https://jobaid-main-1.onrender.com/api/experienced-jobs")
    .then((res) => res.json())
    .then((data) => setExperiencedJobs(data));
}, []);

  // safer filtering
const [fresherJobs, setFresherJobs] = useState<any[]>([]);
const [experiencedJobs, setExperiencedJobs] = useState<any[]>([]);


  return (
    <Layout>
      <section className="py-12 bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="container-custom text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/70 mx-auto mb-6 flex items-center justify-center">
            <Briefcase className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="heading-1 text-foreground mb-4">
            <span className="text-gradient">Latest Job Openings</span>
          </h1>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">

          {/* {loading && <p className="text-center">Loading jobs...</p>} */}

          {!loading && jobs.length === 0 && (
            <p className="text-center text-red-500">No jobs found</p>
          )}

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Fresher Jobs */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Fresher Jobs
              </h2>

              {fresherJobs.length === 0 && (
                <p>No fresher jobs available</p>
              )}

              {fresherJobs.map((job, index) => (
                <div
                  key={job.id || job._id || index}
                  className="bg-card rounded-2xl p-6 shadow-soft border border-border mb-4"
                >
                  <h3 className="text-lg font-semibold mb-2">
                    {job.title || job.jobTitle}
                  </h3>

                  <p className="text-muted-foreground mb-2">
                    {job.company || job.companyName}
                  </p>

                  <div className="flex gap-4 text-sm mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location || job.city}
                    </span>

                    <span className="flex items-center gap-1 text-primary font-medium">
                      <DollarSign className="w-4 h-4" />
                      {job.salary || job.package}
                    </span>
                  </div>

<Button
  size="sm"
  onClick={() =>
    window.open(
"https://docs.google.com/forms/d/e/1FAIpQLSfndp5G4lnmk7QK9vL12_DCzDWgcOz9q8RK6vLqqXVVhwfyBA/viewform?usp=header"
    )
  }
>
  Apply Now
</Button>
                </div>
              ))}
            </div>

            {/* Experienced Jobs */}
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-6">
                Experienced Jobs
              </h2>

              {experiencedJobs.length === 0 && (
                <p>No experienced jobs available</p>
              )}

              {experiencedJobs.map((job, index) => (
                <div
                  key={job.id || job._id || index}
                  className="bg-card rounded-2xl p-6 shadow-soft border border-border mb-4"
                >
                  <h3 className="text-lg font-semibold mb-2">
                    {job.title || job.jobTitle}
                  </h3>

                  <p className="text-muted-foreground mb-2">
                    {job.company || job.companyName}
                  </p>

                  <div className="flex gap-4 text-sm mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location || job.city}
                    </span>

                    <span className="flex items-center gap-1 text-primary font-medium">
                      <DollarSign className="w-4 h-4" />
                      {job.salary || job.package}
                    </span>
                  </div>

<Button
  size="sm"
  onClick={() =>
    window.open(
"https://docs.google.com/forms/d/e/1FAIpQLSdH8JxntZYfp6crJER75qTOnruezdRrXOqNPUnEK0kejEDeCg/viewform?usp=publish-editor"
    )
  }
>
  Apply Now
</Button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    </Layout>
  );
}