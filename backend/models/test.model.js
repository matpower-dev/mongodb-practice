import mongoose from "mongoose";
import { Schema } from "mongoose";

const TestSchema = new Schema(
  {
    media: {
      type: String,
      required: true,
    },
    width: {
      type: Number,
      required: true,
    }
  },
  { timestamps: true }
);
export default mongoose.model("Test", TestSchema);