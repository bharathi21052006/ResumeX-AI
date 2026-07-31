import { useState } from "react";
import { generateCoverLetter } from "../services/coverLetter";
import jsPDF from "jspdf";


function CoverLetter() {

  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState("");


  const [formData, setFormData] = useState({

    fullName: "",

    education: {
      degree: "",
    },

    skills: [],

    objective: "",

    project: {
      title: "",
    },

  });



  const handleGenerate = async () => {

    try {

      setLoading(true);

      const result = await generateCoverLetter(formData);

      setLetter(result);

    }

    catch(error){

      console.error(error);

      alert("Failed to generate cover letter");

    }

    finally{

      setLoading(false);

    }

  };




  const copyLetter = () => {

    navigator.clipboard.writeText(letter);

    alert("Cover Letter Copied!");

  };





  const downloadPDF = () => {

    const pdf = new jsPDF();


    pdf.setFontSize(18);

    pdf.text(
      "Cover Letter",
      20,
      20
    );


    pdf.setFontSize(12);


    const lines = pdf.splitTextToSize(
      letter,
      170
    );


    pdf.text(
      lines,
      20,
      40
    );


    pdf.save(
      "Cover_Letter.pdf"
    );

  };






  return (

    <div className="min-h-screen bg-gray-100 p-8">


      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl p-8">



        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">

          ✉️ Cover Letter Generator

        </h1>





        <input

          type="text"

          placeholder="Full Name"

          className="w-full border p-3 rounded-xl mb-4"

          onChange={(e)=>

            setFormData({

              ...formData,

              fullName:e.target.value

            })

          }

        />






        <input

          type="text"

          placeholder="Degree"

          className="w-full border p-3 rounded-xl mb-4"

          onChange={(e)=>

            setFormData({

              ...formData,

              education:{
                degree:e.target.value
              }

            })

          }

        />







        <textarea

          placeholder="Skills (React, Java, Python)"

          rows="4"

          className="w-full border p-3 rounded-xl mb-4"

          onChange={(e)=>

            setFormData({

              ...formData,

              skills:e.target.value
              .split(",")
              .map(skill=>skill.trim())

            })

          }

        />







        <textarea

          placeholder="Career Objective"

          rows="4"

          className="w-full border p-3 rounded-xl mb-4"

          onChange={(e)=>

            setFormData({

              ...formData,

              objective:e.target.value

            })

          }

        />







        <input

          type="text"

          placeholder="Project Name"

          className="w-full border p-3 rounded-xl mb-4"

          onChange={(e)=>

            setFormData({

              ...formData,

              project:{
                title:e.target.value
              }

            })

          }

        />







        <button

          onClick={handleGenerate}

          disabled={loading}

          className={`

          w-full py-3 rounded-xl text-white font-bold text-lg

          ${
            loading

            ?

            "bg-gray-400"

            :

            "bg-blue-600 hover:bg-blue-700"

          }

          `}

        >

          {

          loading

          ?

          "Generating..."

          :

          "Generate Cover Letter 🚀"

          }


        </button>









        {
          letter &&

          <div className="mt-8">



            <div className="flex justify-between items-center mb-4">


              <h2 className="text-2xl font-bold text-green-600">

                Generated Cover Letter

              </h2>





              <div className="flex gap-3">


                <button

                  onClick={copyLetter}

                  className="bg-green-600 text-white px-5 py-2 rounded-lg"

                >

                  Copy

                </button>





                <button

                  onClick={downloadPDF}

                  className="bg-blue-600 text-white px-5 py-2 rounded-lg"

                >

                  Download PDF

                </button>



              </div>


            </div>







            <div

            className="

            bg-gray-100

            p-6

            rounded-xl

            whitespace-pre-wrap

            leading-8

            "

            >

              {letter}

            </div>




          </div>

        }



      </div>


    </div>

  );

}


export default CoverLetter;