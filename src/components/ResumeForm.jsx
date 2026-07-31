import { useState } from "react";
import ExperienceForm from "./ExperienceForm";
import ProjectForm from "./ProjectForm";
import CertificationForm from "./CertificationForm";
import PhotoUpload from "./PhotoUpload";
import LanguageForm from "./LanguageForm";

import {
  generateObjective,
  generateSkills,
} from "../services/gemini";

function ResumeForm({ resumeData, setResumeData }) {

  const handleGenerateObjective = async () => {
    try {
      const objective = await generateObjective(resumeData);

      setResumeData({
        ...resumeData,
        objective,
      });
    } catch (error) {
      console.log(error);
      alert("AI Objective generation failed");
    }
  };

  const handleGenerateSkills = async () => {
    try {
      const skills = await generateSkills(resumeData);

      setResumeData({
        ...resumeData,
        skills,
      });
    } catch (error) {
      console.log(error);
      alert("AI Skills generation failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-3xl font-bold mb-6">
        Personal Information
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Full Name"
          value={resumeData.fullName}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              fullName:e.target.value,
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          type="email"
          placeholder="Email"
          value={resumeData.email}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              email:e.target.value,
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={resumeData.phone}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              phone:e.target.value,
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          type="text"
          placeholder="Location"
          value={resumeData.location}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              location:e.target.value,
            })
          }
          className="w-full border rounded-lg p-3"
        />
        {/* LinkedIn */}

<input
  type="url"
  placeholder="LinkedIn Profile URL"
  value={resumeData.linkedin}
  onChange={(e)=>
    setResumeData({
      ...resumeData,
      linkedin:e.target.value,
    })
  }
  className="w-full border rounded-lg p-3"
/>

{/* GitHub */}

<input
  type="url"
  placeholder="GitHub Profile URL"
  value={resumeData.github}
  onChange={(e)=>
    setResumeData({
      ...resumeData,
      github:e.target.value,
    })
  }
  className="w-full border rounded-lg p-3"
/>

{/* Portfolio */}

<input
  type="url"
  placeholder="Portfolio Website URL"
  value={resumeData.portfolio}
  onChange={(e)=>
    setResumeData({
      ...resumeData,
      portfolio:e.target.value,
    })
  }
  className="w-full border rounded-lg p-3"
/>
        <textarea
          placeholder="Career Objective"
          value={resumeData.objective}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              objective:e.target.value,
            })
          }
          className="w-full border rounded-lg p-3 h-32"
        />

        <button
          onClick={handleGenerateObjective}
          className="w-full bg-blue-600 text-white py-3 rounded-lg"
        >
          🤖 Generate Objective with AI
        </button>

        <h2 className="text-2xl font-bold mt-8">
          Education
        </h2>

        <input
          placeholder="Degree"
          value={resumeData.education.degree}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              education:{
                ...resumeData.education,
                degree:e.target.value,
              },
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          placeholder="College"
          value={resumeData.education.college}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              education:{
                ...resumeData.education,
                college:e.target.value,
              },
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <input
          placeholder="University"
          value={resumeData.education.university}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              education:{
                ...resumeData.education,
                university:e.target.value,
              },
            })
          }
          className="w-full border rounded-lg p-3"
        />

        <div className="grid grid-cols-3 gap-3">

          <input
            placeholder="Start Year"
            value={resumeData.education.startYear}
            onChange={(e)=>
              setResumeData({
                ...resumeData,
                education:{
                  ...resumeData.education,
                  startYear:e.target.value,
                },
              })
            }
            className="border rounded-lg p-3"
          />

          <input
            placeholder="End Year"
            value={resumeData.education.endYear}
            onChange={(e)=>
              setResumeData({
                ...resumeData,
                education:{
                  ...resumeData.education,
                  endYear:e.target.value,
                },
              })
            }
            className="border rounded-lg p-3"
          />

          <input
            placeholder="CGPA"
            value={resumeData.education.cgpa}
            onChange={(e)=>
              setResumeData({
                ...resumeData,
                education:{
                  ...resumeData.education,
                  cgpa:e.target.value,
                },
              })
            }
            className="border rounded-lg p-3"
          />

        </div>

        <h2 className="text-2xl font-bold mt-8">
          Skills
        </h2>

        <textarea
          placeholder="React, Java, Python, SQL..."
          value={resumeData.skills}
          onChange={(e)=>
            setResumeData({
              ...resumeData,
              skills:e.target.value,
            })
          }
          className="w-full border rounded-lg p-3 h-28"
        />

        <button
          onClick={handleGenerateSkills}
          className="w-full bg-green-600 text-white py-3 rounded-lg"
        >
          ✨ Generate Skills with AI
        </button>

        <ExperienceForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <ProjectForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <CertificationForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <PhotoUpload
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

        <LanguageForm
          resumeData={resumeData}
          setResumeData={setResumeData}
        />

      </div>

    </div>
  );
}

export default ResumeForm;