import { getLanguageById } from "../utils/languageMap.js";
import { runBatch } from "./judge0Services.js";
import Problem from "../models/problemModel.js";
import User from "../models/userModel.js";
import Submission from "../models/submissionModel.js";


export const buildFinalCode = (driverCode, solutionCode) => {
  if (!driverCode) return solutionCode   // fallback if no driver
  return driverCode.replace("// SOLUTION", solutionCode)
}

export const getDriver = (problem, language) => {
  const entry = problem.driverCode?.find(
    d => d.language.toLowerCase() === language.toLowerCase()
  )
  return entry?.code || null
}

export const validateProblem = async (data) => {
  const { referenceSolution, visibleTestCases, driverCode } = data;

  if (!referenceSolution?.length || !visibleTestCases?.length) {
    throw new Error("referenceSolution and visibleTestCases are required");
  }

  for (const element of referenceSolution) {
    const languageId = getLanguageById(element.language);

    const driver = driverCode?.find(
      d => d.language.toLowerCase() === element.language.toLowerCase()
    )

    const finalCode = driver
      ? buildFinalCode(driver.code, element.completeCode)
      : element.completeCode  

    const submissions = visibleTestCases.map(tc => ({
      source_code: finalCode,
      language_id: languageId,
      stdin: tc.input,
      expected_output: tc.output
    }));

    const results = await runBatch(submissions);
    const allPassed = results.every(r => r.status_id === 3);

    if (!allPassed) {
      throw new Error(`Validation failed for ${element.language}`);
    }
  }
};

// ── CREATE ────────────────────────────────────────────────────────────
export const validateAndCreateProblem = async (data, userId) => {
  await validateProblem(data);
  return await Problem.create({ ...data, problemCreator: userId });
};

// ── UPDATE ────────────────────────────────────────────────────────────
export const updateProblemService = async (id, data) => {
  if (data.referenceSolution || data.visibleTestCases) {
    await validateProblem(data);
  }
  const updated = await Problem.findByIdAndUpdate(id, data, { new: true });
  if (!updated) throw new Error("Problem not found");
  return updated;
};

// ── GET ALL (paginated) ───────────────────────────────────────────────
export const getAllProblemsService = async (page, limit) => {
  const skip = (page - 1) * limit;
  return await Problem.find()
    .select("-hiddenTestCases -driverCode -referenceSolution")
    .skip(skip)
    .limit(limit);
};

// ── GET BY ID ─────────────────────────────────────────────────────────
export const getProblemByIdService = async (id) => {
  // hide driverCode and hiddenTestCases from frontend
  const problem = await Problem.findById(id)
    .select("-hiddenTestCases -driverCode -referenceSolution");
  if (!problem) throw new Error("Problem not found");
  return problem;
};

// ── SOLVED ────────────────────────────────────────────────────────────
export const getSolvedProblemsService = async (userId) => {
  const user = await User.findById(userId).populate("problemSolved");
  return user.problemSolved;
};

// ── SUBMISSIONS ───────────────────────────────────────────────────────
export const getSubmittedProblemsService = async (userId, problemId) => {
  return await Submission.find({ userId, problemId });
};
