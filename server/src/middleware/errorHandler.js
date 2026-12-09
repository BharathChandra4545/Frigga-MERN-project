export function notFound(req, res) {
  res.status(404).json({ success: false, message: "API route not found" });
}
export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON request body" });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Request body is too large" });
  }
  if (error.name === "ValidationError") {
    return res.status(400).json({ success: false, message: "Database validation failed" });
  }
  res.status(500).json({ success: false, message: "Internal server error" });
}