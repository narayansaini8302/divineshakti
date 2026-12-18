export default function FormStatus({ status, message }) {
  if (!status) return null;
  const isError = status === "error";
  return <div role="alert" className={`mb-5 rounded-md border p-4 text-sm ${isError ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-700"}`}>{message}</div>;
}
