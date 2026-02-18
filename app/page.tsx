export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-300 p-10">
      <div className="flex flex-row flex-wrap gap-8">

        <div className="flex flex-col w-80 rounded-3xl shadow-xl bg-[#111827] text-white">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1598983870677-01e066a0b901?q=80&w=1170&auto=format&fit=crop"
              className="w-full h-44 object-cover rounded-t-3xl"
            />

            <span className="absolute top-4 right-4 bg-gray-600 px-3 py-1 text-sm rounded-full">
              sans
            </span>

            <img
              src="https://images.unsplash.com/photo-1561131989-b8112bafbd43?q=80&w=687&auto=format&fit=crop"
              className="absolute -bottom-10 left-6 w-20 h-20 object-cover rounded-full border-4 border-[#111827]"
            />
          </div>

          <div className="flex flex-col gap-4 pt-14 pb-6 px-6">
            <div>
              <h2 className="font-semibold text-lg">George</h2>
              <p className="text-gray-400 text-sm">Dermatólogo</p>
            </div>

            <div className="flex justify-between text-sm">
              <span>⭐ 5.0 Calificacion</span>
              <span>$100 la hora</span>
              <span>6 Años de experiencia</span>
            </div>

            <button className="bg-blue-500 hover:bg-blue-600 transition p-3 rounded-xl font-medium">
              Contactar
            </button>
          </div>
        </div>

        <div className="flex flex-col w-80 rounded-3xl shadow-xl">
          <div className="relative">
            <img
              src="https://plus.unsplash.com/premium_photo-1675237625761-e4699063983d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="w-full h-44 object-cover rounded-t-3xl"
            />

            <span className="absolute top-4 right-4 bg-white text-gray-700 px-3 py-1 text-sm rounded-full shadow">
              :v
            </span>

            <img
              src="https://images.unsplash.com/photo-1469598614039-ccfeb0a21111?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="absolute -bottom-10 left-6 w-20 h-20 object-cover rounded-full border-4 border-white"
            />
          </div>

          <div className="flex flex-col gap-4 bg-amber-100 pt-14 pb-6 px-6 rounded-b-3xl">
            <div>
              <h2 className="font-semibold text-lg text-gray-800">
                Stuart Fruver
              </h2>
              <p className="text-gray-500 text-sm">
                Arquitecto
              </p>
            </div>

            <div className="flex justify-between text-sm text-gray-700">
              <span>⭐ 5.0 calificacion</span>
              <span>$150 la hora</span>
              <span>8 Años de experiencia</span>
            </div>

            <button className="bg-amber-600 hover:bg-amber-700 text-white transition p-3 rounded-xl font-medium">
              Contactar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
