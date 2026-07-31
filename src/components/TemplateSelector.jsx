function TemplateSelector({ 
  template, 
  setTemplate,
  theme,
  setTheme
}) {


  const templates = [

    {
      id:"1",
      name:"Professional",
      color:"bg-blue-100",
      text:"text-blue-700"
    },

    {
      id:"2",
      name:"Modern",
      color:"bg-green-100",
      text:"text-green-700"
    },

    {
      id:"3",
      name:"Minimal ATS",
      color:"bg-purple-100",
      text:"text-purple-700"
    },

  ];



  const themes = [

    {
      id:"blue",
      name:"Blue",
      color:"bg-blue-700"
    },

    {
      id:"green",
      name:"Green",
      color:"bg-green-700"
    },

    {
      id:"purple",
      name:"Purple",
      color:"bg-purple-700"
    },

    {
      id:"red",
      name:"Red",
      color:"bg-red-700"
    },

    {
      id:"black",
      name:"Black",
      color:"bg-black"
    }

  ];





return (

<div>



<h2 className="text-xl font-bold mb-5">

📄 Choose Resume Template

</h2>




<div className="
grid
grid-cols-1
md:grid-cols-3
gap-6
mb-10
">


{

templates.map((item)=>(


<div

key={item.id}

onClick={()=>setTemplate(item.id)}

className={`

cursor-pointer
rounded-2xl
shadow-lg
p-5
border-4
transition
hover:scale-105


${
template===item.id
?
"border-blue-600"
:
"border-transparent"
}

`}


>


<div

className={`

${item.color}

h-52
rounded-xl
flex
items-center
justify-center

`}

>


<div className="text-center">


<h3 className={`text-2xl font-bold ${item.text}`}>

{item.name}

</h3>


<p className="mt-3 text-gray-600">

ATS Friendly Resume

</p>


</div>


</div>





<button

onClick={()=>setTemplate(item.id)}

className="

w-full
mt-5
bg-blue-600
hover:bg-blue-700
text-white
py-3
rounded-xl
font-bold

"

>

✓ Use Template

</button>



</div>


))


}


</div>







<h2 className="text-xl font-bold mb-5">

🎨 Choose Color Theme

</h2>




<div className="
flex
gap-4
flex-wrap
">


{

themes.map((item)=>(


<button

key={item.id}

onClick={()=>setTheme(item.id)}

className={`

${item.color}

text-white
px-6
py-3
rounded-full
font-bold
transition


${
theme===item.id
?
"ring-4 ring-gray-300 scale-110"
:
""
}

`}

>

{item.name}

</button>


))


}


</div>



</div>

);


}


export default TemplateSelector;