import React, { useEffect, useState } from "react";
import { CreateComplaintDialog } from "@/components/custom/CreateComplaintDialog";
import useComplaintStore from "@/store/useComplaintStore";
import { ComplaintCard } from "@/components/custom/complaintCard";

const HomePage = () => {
  const { complaints, loading, error, fetchComplaints } = useComplaintStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleOpen = () => setOpen(!open);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <CreateComplaintDialog open={open} handleOpen={handleOpen} />
      {complaints.map((complaint) => (
        <ComplaintCard key={complaint.id} complaint={complaint} />
      ))}
    </div>
  );
};

export default HomePage;