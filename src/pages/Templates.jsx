import { Link } from "react-router-dom";

const templates = [
  {
    id: 1,
    name: "Professional",
  },
  {
    id: 2,
    name: "Modern",
  },
  {
    id: 3,
    name: "Minimal",
  },
];


function Templates() {

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Resume Templates
      </h1>


      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {templates.map((template) => (

          <div
            key={template.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >

            <div className="h-80 bg-blue-100 flex items-center justify-center">
              <h2 className="text-3xl font-bold text-blue-700">
                {template.name}
              </h2>
            </div>


            <div className="p-5">

              <Link
                to={`/resume-builder?template=${template.id}`}
                className="block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Use Template
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}


export default Templates;