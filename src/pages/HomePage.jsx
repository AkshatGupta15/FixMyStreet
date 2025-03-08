import React, { useEffect, useState } from "react";
import { CreateComplaintDialog } from "@/components/custom/CreateComplaintDialog";
import useComplaintStore from "@/store/useComplaintStore";
import { ComplaintCard } from "@/components/custom/complaintCard";
const HomePage = () => {
  const { complaints, loading, error, fetchComplaints } = useComplaintStore();
  const [open, setOpen] = useState(false);
  const [createComplaintDialogBox, setCreateComplaintDialogBox] = useState(false);
  const handleDialogOpenForComplaintCreation = () => {
    console.log("CLcike")
    setCreateComplaintDialogBox(!createComplaintDialogBox);
  }

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleOpen = () => setOpen(!open);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {complaints ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <CreateComplaintDialog open={open} handleOpen={handleOpen} />
          {complaints.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))}
        </div>
      ) : (
        <div className="w-full h-screen flex flex-col items-center justify-center p-4">
  <img 
    src="/no_data.jpg" 
    alt="No complaints found" 
    className="w-full max-w-md mx-auto mb-8" 
    loading="lazy" 
  />
  <p className="text-4xl font-light text-gray-800 mb-4 text-center">
    No complaints found
  </p>
  <p className="text-lg text-gray-600 mb-8 text-center">
    Create a complaint from the sidebar to get started.
  </p>
  <button 
    className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 ease-in-out"
    aria-label="Create Complaint"
    onClick={handleDialogOpenForComplaintCreation}
  >
    Create Complaint
  </button>
  <CreateComplaintDialog open={createComplaintDialogBox} handleOpen={handleDialogOpenForComplaintCreation} />

</div>
      )}
    </div>
  );
};

export default HomePage;