import { ComplaintCard } from "@/components/custom/complaintCard";
import { CardPlacehoderSkeleton } from "@/components/custom/skeleton/complaintCardSkeleton";
import { useEffect, useState } from "react";
import useComplaints from "@/hooks/useComplaints";

const HomePage = () => {
  const { complaints, loading, error } = useComplaints();
  const [complaintsList, setComplaintsList] = useState([]);
  useEffect(() => {
    setComplaintsList(complaints);
  }, [complaints]);

  const handleDelete = (complaintID) => {
    setComplaintsList((prevComplaints) =>
      prevComplaints.filter((complaint) => complaint.id !== complaintID)
    );
  };
  if (loading) return (
    <div>
      <CardPlacehoderSkeleton />
    </div>
  );
  if (error) return <div>Error: {error.message}</div>;
  console.log(complaints);
  return (
    <div className="p-4">
      {complaints.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {complaintsList.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} onDelete={handleDelete}/>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full">
          <img src="/path/to/your/image.png" alt="No complaints" className="w-1/2 h-auto" />
          <p className="mt-4 text-gray-500">No complaints found</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;