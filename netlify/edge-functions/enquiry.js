// Validate the direct Netlify Forms submission without consuming the forwarded body.
export default async function enquiry(request, context) {
  if (request.method !== "POST") return context.next();
  const data = await request.clone().formData().catch(() => null);
  const value = key => typeof data?.get(key) === "string" ? data.get(key).trim() : "";
  if (value("form-name") !== "project-enquiry" || value("website") || !value("name") ||
      !value("projectType") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")) ||
      value("description").length < 20) {
    return new Response("Invalid enquiry", { status: 400 });
  }
  return context.next();
}

export const config = { path: "/forms.html" };
