import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  startYear: { type: String, required: false },
  endYear: { type: String, required: false },
  description: { type: String, required: false },
});

const Experience = mongoose.model("Experience", ExperienceSchema);
export default Experience;
