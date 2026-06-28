import Submission from "../models/submissionModel.js";

const getProfile = async (req, res) => {
  res.status(200).json({
    message: "Profile fetched successfully",
    user: {
      _id:       req.user._id,
      firstName: req.user.firstName,
      lastName:  req.user.lastName,
      emailId:   req.user.emailId,
      role:      req.user.role,
      createdAt: req.user.createdAt,
    }
  });
};

const getRecentSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate("problemId", "title difficulty")  

    res.status(200).json({ data: submissions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export { getProfile, getRecentSubmissions };