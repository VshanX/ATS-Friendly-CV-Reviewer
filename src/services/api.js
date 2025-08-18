const BASE_URL = "http://127.0.0.1:8000";

export async function uploadResume(file) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch(`${BASE_URL}/resume/upload`, {
    method: "POST",
    body: formData,
  });
  return await response.json();
}

export async function getReview(parsedResume) {
  const response = await fetch(`${BASE_URL}/review/`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(parsedResume),
  });
  return await response.json();
}