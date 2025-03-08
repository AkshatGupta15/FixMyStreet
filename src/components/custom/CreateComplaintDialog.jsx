import React, { useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Stepper,
  Step,
  Button,
  Input,
  Textarea,
} from "@material-tailwind/react";
import ImageUploader from "./fileUpload"; // Ensure this path is correct
import FileUpload from "./fileUpload";

export function CreateComplaintDialog({ open, handleOpen }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isLastStep, setIsLastStep] = useState(false);
  const [isFirstStep, setIsFirstStep] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    latitude: "",
    longitude: "",
    image: null, // To store the uploaded image file
  });

  const handleNext = () => !isLastStep && setActiveStep((cur) => cur + 1);
  const handlePrev = () => !isFirstStep && setActiveStep((cur) => cur - 1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (image) => {
    setFormData((prev) => ({ ...prev, image })); // Update formData with the uploaded image
  };

  const handleSubmit = () => {
    console.log("Submitting", formData);
    handleOpen(); // Close the dialog after submitting
  };

  return (
    <Dialog open={open} handler={handleOpen} size="md">
      <DialogHeader>Create Complaint</DialogHeader>
      <DialogBody divider>
        <div className="w-full py-4 px-8">
          <Stepper
            activeStep={activeStep}
            isLastStep={(value) => setIsLastStep(value)}
            isFirstStep={(value) => setIsFirstStep(value)}
          >
            <Step onClick={() => setActiveStep(0)}>1</Step>
            <Step onClick={() => setActiveStep(1)}>2</Step>
            <Step onClick={() => setActiveStep(2)}>3</Step>
          </Stepper>

          <div className="mt-8">
            {activeStep === 0 && (
              <div className="space-y-4">
                <Input
                  label="Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
                <Textarea
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
                <Input
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                />
              </div>
            )}

            {activeStep === 1 && (
              <div className="space-y-4">
                <Input
                  label="Latitude"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                />
                <Input
                  label="Longitude"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                />
              </div>
            )}

            {activeStep === 2 && (
              <div className="space-y-4">
                <FileUpload/>
              </div>
            )}
          </div>
        </div>
      </DialogBody>
      <DialogFooter>
        <Button onClick={handlePrev} disabled={isFirstStep}>
          Prev
        </Button>
        {isLastStep ? (
          <Button onClick={handleSubmit}>Submit</Button>
        ) : (
          <Button onClick={handleNext}>Next</Button>
        )}
      </DialogFooter>
    </Dialog>
  );
}