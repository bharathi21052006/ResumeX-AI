export async function generateATSScore(data) {
  let score = 0;

  const strengths = [];
  const improvements = [];

  // ==========================
  // Personal Information
  // ==========================

  if (data.fullName?.trim()) {
    score += 5;
    strengths.push("Professional name added.");
  } else {
    improvements.push("Add your full name.");
  }

  if (data.email?.trim()) {
    score += 5;
    strengths.push("Email address provided.");
  } else {
    improvements.push("Add an email address.");
  }

  if (data.phone?.trim()) {
    score += 5;
    strengths.push("Phone number included.");
  } else {
    improvements.push("Add a phone number.");
  }

  if (data.location?.trim()) {
    score += 5;
    strengths.push("Location mentioned.");
  } else {
    improvements.push("Add your location.");
  }

  // ==========================
  // Career Objective
  // ==========================

  if (data.objective?.trim() && data.objective.trim().length > 30) {
    score += 10;
    strengths.push("Strong career objective.");
  } else {
    improvements.push("Write a better career objective.");
  }

  // ==========================
  // Education
  // ==========================

  if (
    data.education?.degree?.trim() &&
    data.education?.college?.trim() &&
    data.education?.university?.trim()
  ) {
    score += 20;
    strengths.push("Education details are complete.");
  } else {
    improvements.push("Complete your education details.");
  }

  // ==========================
  // Skills
  // ==========================

  if (data.skills?.trim() && data.skills.trim().length > 10) {
    score += 15;
    strengths.push("Relevant technical skills added.");
  } else {
    improvements.push("Add more technical skills.");
  }

  // ==========================
  // Experience
  // ==========================

  if (
    data.experience?.company?.trim() ||
    data.experience?.role?.trim() ||
    data.experience?.description?.trim()
  ) {
    score += 15;
    strengths.push("Experience section available.");
  } else {
    improvements.push("Add work experience or internship.");
  }

  // ==========================
  // Projects
  // ==========================

  if (
    data.project?.title?.trim() &&
    data.project?.description?.trim()
  ) {
    score += 15;
    strengths.push("Project section looks good.");
  } else {
    improvements.push("Add a project with description.");
  }

  // ==========================
  // Certifications
  // ==========================

  if (data.certifications?.trim()) {
    score += 5;
    strengths.push("Certifications included.");
  } else {
    improvements.push("Add certifications.");
  }

  // ==========================
  // Languages
  // ==========================

  if (data.languages?.trim()) {
    score += 5;
    strengths.push("Languages added.");
  } else {
    improvements.push("Mention languages known.");
  }

  // ==========================
  // Final Score
  // ==========================

  if (score > 100) score = 100;

  if (score >= 90) {
    strengths.push("Excellent ATS-friendly resume.");
  } else if (score >= 75) {
    strengths.push("Good resume with minor improvements needed.");
  } else if (score >= 60) {
    improvements.push("Improve resume sections to increase ATS score.");
  } else {
    improvements.push("Complete all resume sections for a better ATS score.");
  }

  return {
    score,
    strengths,
    improvements,
  };
}