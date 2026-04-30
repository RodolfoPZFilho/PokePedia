export default function StatusMessage({ title, message, action }) {
  return (
    <section className="status-message" aria-live="polite">
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {action}
    </section>
  );
}
