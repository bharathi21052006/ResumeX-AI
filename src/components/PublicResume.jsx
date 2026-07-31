import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";


function PublicResume({resumeData}) {


const [publicLink,setPublicLink] = useState("");



const generateLink = ()=>{


const id = 
Date.now();



const link =
`${window.location.origin}/resume/${id}`;



localStorage.setItem(
`publicResume_${id}`,
JSON.stringify(resumeData)
);



setPublicLink(link);


};



const copyLink = ()=>{


navigator.clipboard.writeText(publicLink);


alert(
"✅ Resume link copied"
);


};



return (

<div className="bg-white shadow-xl rounded-3xl p-8 mt-10">


<h2 className="text-3xl font-bold text-purple-700 mb-5">

🌐 Public Resume Share

</h2>



<button

onClick={generateLink}

className="
bg-purple-600
hover:bg-purple-700
text-white
px-6
py-3
rounded-lg
font-bold
"

>

{
publicLink
?
"Generate New Link"
:
"Generate Public Link"
}

</button>




{
publicLink &&

<div className="mt-6">


<p className="font-semibold mb-3">

Your Resume Link:

</p>



<div className="bg-gray-100 p-3 rounded break-all">

{publicLink}

</div>




<button

onClick={copyLink}

className="
mt-4
bg-blue-600
hover:bg-blue-700
text-white
px-5
py-2
rounded
"

>

📋 Copy Link

</button>




<div className="mt-6">

<QRCodeCanvas

value={publicLink}

size={180}

/>

</div>


</div>

}



</div>

);


}


export default PublicResume;