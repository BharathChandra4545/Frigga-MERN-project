export function validateTask(data = {}) {
  const errors = {};
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    errors.body = "Task details must be a JSON object";
    return errors;
  }
  if (typeof data.title !== "string" || !data.title.trim()) {
    errors.title = "Task title is required";
  } else if (data.title.trim().length > 100) {
    errors.title = "Task title must be 100 characters or fewer";
  }
  if (data.description !== undefined &&
      (typeof data.description !== "string" || data.description.length > 500)) {
    errors.description = "Description must be 500 characters or fewer";
  }
  if (data.status !== undefined && !["Pending", "Completed"].includes(data.status)) {
    errors.status = "Status must be Pending or Completed";
  }
  return errors;
}