import { useRef, useState } from "react";
import html2pdf from "html2pdf.js";

import ResumeTemplate1 from "../templates/ResumeTemplate1";
import ResumeTemplate2 from "../templates/ResumeTemplate2";
import ResumeTemplate3 from "../templates/ResumeTemplate3";


function ResumePreview({ resumeData, template, theme }) {

  const resumeRef = useRef();

  const [loading, setLoading] = useState(false);



  // Download PDF

  const downloadPDF = async () => {

    try {

      setLoading(true);

      const element = resumeRef.current;


      const fileName =
        resumeData.fullName
          ? `${resumeData.fullName}_Resume.pdf`
          : "Resume.pdf";



      const options = {

        margin: [
          0.2,
          0.2,
          0.2,
          0.2
        ],

        filename: fileName,


        image: {

          type: "jpeg",

          quality: 1,

        },


        html2canvas: {

          scale: 3,

          useCORS: true,

          logging: false,

          backgroundColor: "#ffffff",


          onclone: (clonedDoc) => {

            const elements =
              clonedDoc.querySelectorAll("*");


            elements.forEach((el) => {

              el.style.color = "#000000";

              el.style.backgroundColor = "#ffffff";

              el.style.borderColor = "#000000";

            });


          },


        },


        jsPDF: {

          unit: "mm",

          format: "a4",

          orientation: "portrait",

        },


      };



      await html2pdf()

        .set(options)

        .from(element)

        .save();



    } catch(error) {


      console.log(
        "PDF Error:",
        error
      );


    } finally {


      setLoading(false);


    }

  };






  // Template Renderer

  const renderTemplate = () => {


    switch(template) {


      case "1":

        return (

          <ResumeTemplate1

            resumeData={resumeData}

            theme={theme}

          />

        );



      case "2":

        return (

          <ResumeTemplate2

            resumeData={resumeData}

            theme={theme}

          />

        );



      case "3":

        return (

          <ResumeTemplate3

            resumeData={resumeData}

            theme={theme}

          />

        );



      default:

        return (

          <ResumeTemplate1

            resumeData={resumeData}

            theme={theme}

          />

        );


    }

  };






  return (


    <div

      className="
        bg-white
        rounded-xl
        shadow-lg
        p-6
      "

    >



      <div

        className="
          flex
          justify-between
          items-center
          mb-5
        "

      >


        <h2

          className="
            text-2xl
            font-bold
            text-blue-700
          "

        >

          Resume Preview

        </h2>



        <button


          onClick={downloadPDF}


          disabled={loading}


          className={`

            px-5
            py-2
            rounded-lg
            text-white
            font-semibold

            ${
              loading
              ?
              "bg-gray-400 cursor-not-allowed"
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
            "Download PDF"
          }


        </button>


      </div>





      {/* Resume Container */}

      <div


        ref={resumeRef}


        id="resume-preview"


        style={{

          backgroundColor: "#ffffff",

          color: "#000000"

        }}


        className="

          border

          rounded-lg

          p-6

          min-h-[1000px]

        "


      >


        {renderTemplate()}


      </div>



    </div>


  );


}


export default ResumePreview;