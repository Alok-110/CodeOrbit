import Problem from "../models/problemModel.js";
import Submission from "../models/submissionModel.js";
import User from "../models/userModel.js";
import { getLanguageById } from "../utils/languageMap.js";
import { runBatch } from "./judge0Services.js";
import { buildFinalCode, getDriver } from "./problemServices.js";

export const submitCodeService = async (userId, problemId, code, language) => {
  if (!userId || !problemId || !code || !language) {
    throw new Error("Missing fields");
  }

  // fetch full problem including driverCode and hiddenTestCases
  const problem = await Problem.findById(problemId);
  if (!problem) throw new Error("Problem not found");

  // create submission record
  const submission = await Submission.create({
    userId,
    problemId,
    language,
    code,  // store the raw user function (not wrapped)
    status: "pending",
    testCasesTotal: problem.hiddenTestCases.length
  });

  const languageId = getLanguageById(language);

  // inject user's function into driver before sending to judge0
  const driver = getDriver(problem, language)
  const finalCode = buildFinalCode(driver, code)

  const submissions = problem.hiddenTestCases.map(tc => ({
    source_code: finalCode,
    language_id: languageId,
    stdin: tc.input,
    expected_output: tc.output
  }));

  const results = await runBatch(submissions);

  // evaluate results
  let testCasesPassed = 0;
  let runtime = 0;
  let memory = 0;
  let status = "Accepted";
  let errorMessage = "";

  for (const test of results) {
    if (test.status_id === 3) {
      testCasesPassed++;
      runtime += parseFloat(test.time || 0);
      memory = Math.max(memory, test.memory || 0);
    } else {
      status = test.status_id === 4 ? "error" : "wrong";
      const Buffer = (await import("buffer")).Buffer;
      errorMessage = test.stderr
        ? Buffer.from(test.stderr, "base64").toString("utf-8")
        : test.compile_output
        ? Buffer.from(test.compile_output, "base64").toString("utf-8")
        : "";
    }
  }

  // save result
  submission.status = status;
  submission.testCasesPassed = testCasesPassed;
  submission.runtime = runtime;
  submission.memory = memory;
  submission.errorMessage = errorMessage;
  await submission.save();

  // mark problem solved
  if (status === "Accepted") {
    await User.findByIdAndUpdate(userId, {
      $addToSet: { problemSolved: problemId.toString() }
    });
  }

  return { status, runtime, memory, testCasesPassed, errorMessage };
};
