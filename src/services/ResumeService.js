const STORAGE_KEY = "resumex_resumes";


// Save new resume version
export function saveResume(resumeData) {

  const existing =
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];


  const newResume = {
    id: Date.now(),
    name:
      resumeData.fullName
        ? `${resumeData.fullName} Resume`
        : "My Resume",

    createdAt: new Date().toLocaleString(),

    data: resumeData
  };


  const updated = [
    ...existing,
    newResume
  ];


  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );


  return newResume;
}



// Get all saved resumes
export function getResumes(){

  return (
    JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    ) || []
  );

}



// Delete resume version
export function deleteResume(id){

  const resumes = getResumes();


  const updated =
    resumes.filter(
      resume => resume.id !== id
    );


  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

}



// Get single resume
export function getResumeById(id){

  const resumes = getResumes();


  return resumes.find(
    resume => resume.id === Number(id)
  );

}