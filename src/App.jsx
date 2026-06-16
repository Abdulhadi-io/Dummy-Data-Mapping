import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-600">
        Users Data Mapping
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user?.id}
            className="bg-white rounded-xl shadow-lg p-6 hover:scale-120 duration-150"
          >
            <img
              src={user?.image}
              alt={user?.firstName}
              className="w-24 h-24 rounded-full mx-auto border-2 border-blue-500"
            />

            <h2 className="text-xl font-bold text-center mt-4">
              {user?.firstName} {user?.lastName}
            </h2>

            <p className="text-gray-600 text-center">
              {user?.email}
            </p>

            <p className="text-gray-600 text-center">
              {user?.phone}
            </p>

            <div className="mt-4 space-y-2">
              <p>
                <span className="font-semibold">Age:</span>{" "}
                {user?.age}
              </p>

              <p>
                <span className="font-semibold">Gender:</span>{" "}
                {user?.gender}
              </p>

              <p>
                <span className="font-semibold">Company:</span>{" "}
                {user?.company?.name}
              </p>

              <p>
                <span className="font-semibold">City:</span>{" "}
                {user?.address?.city}
              </p>

              <p>
                <span className="font-semibold">Country:</span>{" "}
                {user?.address?.country}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;