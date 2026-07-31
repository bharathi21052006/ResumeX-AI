import { useState } from "react";
import { generateInterviewQuestions } from "../services/interviewAI";


function AIInterview({ resumeData }) {


  const [role, setRole] = useState("");

  const [result, setResult] = useState("");

  const [loading, setLoading] = useState(false);





  const generate = async () => {



    if (!role.trim()) {

      alert("Please enter job role");

      return;

    }



    if (loading) return;



    try {


      setLoading(true);

      setResult("");



      const response = await generateInterviewQuestions(
        resumeData,
        role
      );



      setResult(response);



    }


    catch(error){


      console.log(
        "AI Interview Error:",
        error
      );


      setResult(
        `
Unable to generate interview questions.

Possible reasons:
• Gemini API quota exceeded
• Invalid API key
• Network issue

Please try again later.
        `
      );


    }



    finally{


      setLoading(false);


    }



  };








return (


<div className="
bg-white
shadow-xl
rounded-3xl
p-8
mt-10
">





<h2 className="
text-3xl
font-bold
text-indigo-700
mb-5
">

🎤 AI Interview Generator

</h2>





<input


value={role}


onChange={(e)=>
setRole(e.target.value)
}


placeholder="Enter job role (Example: React Developer)"


className="
w-full
border
p-3
rounded-lg
text-black
"


/>







<button


onClick={generate}


disabled={loading}


className={`
mt-5
px-6
py-3
rounded-lg
font-bold
text-white

${
loading
?
"bg-gray-500 cursor-not-allowed"
:
"bg-indigo-600 hover:bg-indigo-700"
}

`}


>



{

loading

?

"⏳ Generating..."

:

"🚀 Generate Questions"

}


</button>










{

result &&


<div className="
mt-6
bg-gray-100
p-5
rounded-xl
whitespace-pre-line
text-gray-800
">


{result}


</div>


}








</div>


);


}



export default AIInterview;