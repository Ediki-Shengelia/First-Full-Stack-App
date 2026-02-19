export function getErrorMessage(error, fallback = "Something went wrong") {
  if (error?.response?.status === 422) {
    const errors = error.response.data?.errors;
    if (errors) return Object.values(errors).flat().join(" ");
  }
  return error?.response?.data?.message || error?.message || fallback;
}
