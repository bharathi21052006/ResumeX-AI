import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";

function MyResumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadResumes = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const q = query(
        collection(db, "resumes"),
        where("uid", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setResumes(data);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this resume?");

    if (!ok) return;

    await deleteDoc(doc(db, "resumes", id));

    loadResumes();
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        📂 My Resumes
      </h1>

      {resumes.length === 0 ? (
        <div className="text-xl">
          No resumes found.
        </div>
      ) : (
        <div className="grid gap-6">

          {resumes.map((resume) => (

            <div
              key={resume.id}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold">
                {resume.resumeData.fullName}
              </h2>

              <p>{resume.resumeData.email}</p>

              <p>{resume.resumeData.phone}</p>

              <p>{resume.resumeData.education.degree}</p>

              <div className="mt-5">

                <button
                  onClick={() => handleDelete(resume.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default MyResumes;