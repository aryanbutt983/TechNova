export default function ErrorMessage({ children }) {
  return (
    <div className="alert alert-danger">
      {children}
    </div>
  );
}
