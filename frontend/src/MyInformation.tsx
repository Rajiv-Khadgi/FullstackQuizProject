function MyInformation({
  id,
  name,
  email,
}: {
  id: string;
  name: string;
  email?: string;
}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-4 border border-gray-200">
      <h2 className="text-lg font-semibold text-[#315098] mb-2">User Info</h2>
      <p className="text-gray-700">
        <span className="font-medium">ID:</span> {id}
      </p>
      <p className="text-gray-700">
        <span className="font-medium">Name:</span> {name}
      </p>
      <p className="text-gray-700">
        <span className="font-medium">Email:</span>{" "}
        {email ? email : "No Email Found"}
      </p>
    </div>
  );
}

export default MyInformation;
