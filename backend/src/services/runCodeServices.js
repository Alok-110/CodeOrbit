import Problem from "../models/problemModel.js";
import { getLanguageById } from "../utils/languageMap.js";
import { runBatch } from "./judge0Services.js";
import { buildFinalCode, getDriver } from "./problemServices.js";

export const runCodeService = async (problemId, code, language) => {
  if (!problemId || !code || !language) {
    throw new Error("Missing fields");
  }

  // fetch full problem including driverCode (not exposed to frontend)
  const problem = await Problem.findById(problemId).select("-hiddenTestCases");
  if (!problem) throw new Error("Problem not found");

  const languageId = getLanguageById(language);

  // inject user's function into the driver code
  const driver = getDriver(problem, language)
  const finalCode = buildFinalCode(driver, code)

  const submissions = problem.visibleTestCases.map(tc => ({
    source_code: finalCode,
    language_id: languageId,
    stdin: tc.input,
    expected_output: tc.output
  }));

  const results = await runBatch(submissions);
  return results;
};
