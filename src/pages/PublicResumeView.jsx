import { useParams } from "react-router-dom";
import html2pdf from "html2pdf.js";


function PublicResumeView() {


  const { id } = useParams();



  const storedResume =
    localStorage.getItem(
      `publicResume_${id}`
    );



  const resume = storedResume
    ? JSON.parse(storedResume)
    : null;




  const downloadPDF = () => {

    const element =
      document.getElementById(
        "resume-content"
      );


    html2pdf()
      .set({
        margin: 10,
        filename:
          `${resume.fullName}-Resume.pdf`,

        html2canvas:{
          scale:2
        },

        jsPDF:{
          orientation:"portrait",
          unit:"mm",
          format:"a4"
        }

      })

      .from(element)

      .save();

  };





  if (!resume) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gray-100">

        <h1 className="text-3xl font-bold text-red-600">
          Resume Not Found ❌
        </h1>

      </div>

    );

  }





  return (

    <div className="min-h-screen bg-gray-100 p-8">


      <div className="max-w-4xl mx-auto">


        {/* Download Button */}

        <div className="flex justify-end mb-5">

          <button

            onClick={downloadPDF}

            className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-6
            py-3
            rounded-xl
            font-bold
            "

          >

            📄 Download PDF

          </button>


        </div>





        <div

          id="resume-content"

          className="
          bg-white
          rounded-3xl
          shadow-xl
          p-10
          "

        >



          {/* Header */}

          <div className="border-b pb-6">


            <h1 className="text-4xl font-bold text-blue-700">

              {resume.fullName}

            </h1>



            <p className="mt-2">
              📧 {resume.email}
            </p>


            <p>
              📱 {resume.phone}
            </p>


            <p>
              📍 {resume.location}
            </p>


          </div>







          {
            resume.objective &&

            <section className="mt-6">

              <h2 className="text-2xl font-bold text-blue-600">

                Career Objective

              </h2>


              <p className="mt-2">

                {resume.objective}

              </p>


            </section>

          }








          {
            resume.skills?.length > 0 &&

            <section className="mt-6">


              <h2 className="text-2xl font-bold text-blue-600">

                Skills

              </h2>



              <div className="flex flex-wrap gap-3 mt-3">


                {
                  resume.skills.map(

                    (skill,index)=>(


                      <span

                        key={index}

                        className="
                        bg-blue-100
                        px-4
                        py-2
                        rounded-full
                        "

                      >

                        {skill}

                      </span>


                    )

                  )
                }


              </div>


            </section>

          }








          <section className="mt-6">


            <h2 className="text-2xl font-bold text-blue-600">

              Education

            </h2>



            <p>
              {resume.education?.degree}
            </p>


            <p>
              {resume.education?.college}
            </p>


            <p>
              CGPA: {resume.education?.cgpa}
            </p>



          </section>









          <section className="mt-6">


            <h2 className="text-2xl font-bold text-blue-600">

              Experience

            </h2>



            <p>
              {resume.experience?.company}
            </p>


            <p>
              {resume.experience?.role}
            </p>


            <p>
              {resume.experience?.description}
            </p>



          </section>









          <section className="mt-6">


            <h2 className="text-2xl font-bold text-blue-600">

              Projects

            </h2>



            <p>
              {resume.project?.title}
            </p>


            <p>
              {resume.project?.description}
            </p>



          </section>







        </div>


      </div>


    </div>

  );


}


export default PublicResumeView;