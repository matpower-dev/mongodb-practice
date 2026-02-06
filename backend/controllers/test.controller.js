
import Test from "../models/test.model.js";
import jwt from "jsonwebtoken";



export const addTestData = async (req, res) => {
  const { TestId } = req.params;
  let test = await Test.create({"media": TestId,"width":100})
  const testEntries = await Test.find({ media: TestId })

  res.status(200).json(testEntries);
  return testEntries
};

export const getTestData = async (req, res) => {
  const testEntries = await Test.find({})
  res.status(200).json(testEntries);
  return testEntries
};

