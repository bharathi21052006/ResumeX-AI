export async function generateATSScore(data = {}) {

  let score = 0;

  const strengths = [];
  const improvements = [];


  // Personal Info

  if (data.fullName) {
    score += 5;
    strengths.push("Professional name added.");
  } else {
    improvements.push("Add your full name.");
  }


  if (data.email) {
    score += 5;
    strengths.push("Email address provided.");
  } else {
    improvements.push("Add email address.");
  }


  if (data.phone) {
    score += 5;
    strengths.push("Phone number included.");
  } else {
    improvements.push("Add phone number.");
  }


  if (data.location) {
    score += 5;
    strengths.push("Location mentioned.");
  } else {
    improvements.push("Add location.");
  }



  // Objective

  if (data.objective && data.objective.length > 30) {
    score += 10;
    strengths.push("Career objective added.");
  } else {
    improvements.push("Improve career objective.");
  }



  // Education

  if (data.education) {
    score += 20;
    strengths.push("Education details added.");
  } else {
    improvements.push("Add education details.");
  }



  // Skills

  if (
    Array.isArray(data.skills) &&
    data.skills.length > 0
  ) {

    score += 15;
    strengths.push("Skills added.");

  } else {

    improvements.push("Add skills.");

  }



  // Experience

  if (data.experience) {

    score += 15;
    strengths.push("Experience added.");

  } else {

    improvements.push("Add experience.");

  }



  // Project

  if (data.project) {

    score += 15;
    strengths.push("Project added.");

  } else {

    improvements.push("Add project.");

  }



  // Certifications

  if (
    Array.isArray(data.certifications) &&
    data.certifications.length > 0
  ) {

    score += 5;
    strengths.push("Certifications added.");

  }



  // Languages

  if (
    Array.isArray(data.languages) &&
    data.languages.length > 0
  ) {

    score += 5;
    strengths.push("Languages added.");

  }



  if (score > 100) {
    score = 100;
  }


  return {
    score,
    strengths,
    improvements
  };

}