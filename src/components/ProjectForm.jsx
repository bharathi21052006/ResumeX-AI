import { generateProjectDescription } from "../services/gemini";


function ProjectForm({ resumeData, setResumeData }) {



  const handleAIProject = async () => {


    try {


      const description = await generateProjectDescription(resumeData);



      setResumeData({

        ...resumeData,

        project: {

          ...resumeData.project,

          description,

        },

      });



    } catch(error) {


      console.log(error);

      alert("AI Project generation failed");


    }


  };





  return (

    <div className="mt-10">


      <h2 className="
        text-2xl
        font-bold
        mb-6
      ">

        🚀 Projects

      </h2>





      <div className="
        flex
        flex-col
        gap-5
      ">





        {/* Project Title */}

        <input

          type="text"

          placeholder="Project Title"

          value={resumeData.project.title}

          onChange={(e)=>

            setResumeData({

              ...resumeData,

              project:{

                ...resumeData.project,

                title:e.target.value

              }

            })

          }

          className="
            border
            rounded-xl
            p-3
          "

        />







        {/* Technologies */}


        <input

          type="text"

          placeholder="Technologies Used"

          value={resumeData.project.technologies}

          onChange={(e)=>

            setResumeData({

              ...resumeData,

              project:{

                ...resumeData.project,

                technologies:e.target.value

              }

            })

          }

          className="
            border
            rounded-xl
            p-3
          "

        />









        {/* Description */}


        <textarea

          placeholder="Project Description"

          value={resumeData.project.description}

          onChange={(e)=>

            setResumeData({

              ...resumeData,

              project:{

                ...resumeData.project,

                description:e.target.value

              }

            })

          }

          className="
            border
            rounded-xl
            p-3
            h-32
          "

        />







        {/* AI Button */}


        <button

          onClick={handleAIProject}

          className="
            bg-purple-600
            hover:bg-purple-700
            text-white
            px-4
            py-3
            rounded-xl
            font-semibold
          "

        >

          🚀 Generate Project Description AI

        </button>









        {/* Github */}


        <input

          type="text"

          placeholder="GitHub Link"

          value={resumeData.project.github}

          onChange={(e)=>

            setResumeData({

              ...resumeData,

              project:{

                ...resumeData.project,

                github:e.target.value

              }

            })

          }

          className="
            border
            rounded-xl
            p-3
          "

        />





      </div>


    </div>


  );

}



export default ProjectForm;