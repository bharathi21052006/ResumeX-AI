import { useEffect, useState } from "react";
import { getResumes, deleteResume } from "../services/ResumeService";


function ResumeHistory({ setResumeData }) {

  const [resumes, setResumes] = useState([]);


  const loadResumes = () => {

    const data = getResumes();

    setResumes(data);

  };


  useEffect(() => {

    loadResumes();

  }, []);



  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Delete this resume?"
    );


    if(!confirmDelete)
      return;


    deleteResume(id);

    loadResumes();

  };



  const handleLoad = (resume) => {

    if(setResumeData){

      setResumeData(resume.data);

      localStorage.setItem(
        "resumeData",
        JSON.stringify(resume.data)
      );


      alert(
        "✅ Resume loaded successfully!"
      );

    }

  };



  return (

    <div className="bg-gray-100 p-8 rounded-xl">


      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">
        Resume History
      </h1>



      {
        resumes.length === 0 ?

        (

          <div className="text-center bg-white p-8 rounded-xl shadow">

            <p className="text-gray-600">
              No saved resumes found
            </p>

          </div>

        )


        :


        (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">


            {
              resumes.map((resume)=>(


                <div
                  key={resume.id}
                  className="bg-white rounded-xl shadow-lg p-6"
                >


                  <h2 className="text-xl font-bold mb-3">
                    {resume.name}
                  </h2>



                  <p className="text-gray-500 mb-5">

                    Created:
                    <br />

                    {resume.createdAt}

                  </p>




                  <div className="flex gap-3">


                    <button

                      onClick={() =>
                        handleLoad(resume)
                      }

                      className="
                      bg-blue-600
                      hover:bg-blue-700
                      text-white
                      px-4
                      py-2
                      rounded-lg
                      "

                    >

                      📂 Load

                    </button>




                    <button

                      onClick={() =>
                        handleDelete(resume.id)
                      }

                      className="
                      bg-red-500
                      hover:bg-red-600
                      text-white
                      px-4
                      py-2
                      rounded-lg
                      "

                    >

                      🗑 Delete

                    </button>


                  </div>


                </div>


              ))
            }


          </div>

        )

      }


    </div>

  );

}


export default ResumeHistory;