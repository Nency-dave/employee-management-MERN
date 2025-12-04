const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  // Duplicate key error (email already exists)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  // Validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: Object.values(err.errors).map((e) => e.message).join(", "),
    });
  }

  // CastError (wrong ObjectId)
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  // Default server error
  res.status(500).json({
    success: false,
    message: err.message || "Server Error",
  });
};

module.exports = errorHandler;
