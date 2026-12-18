export default function LazyLesson() {
  return (
    <section className="lesson-card" aria-live="polite">
      <p className="eyebrow">MODULE LOADED</p>
      <h3>You just crossed a lazy boundary.</h3>
      <p>
        This component lives in its own file. React asked Vite for its module
        after you clicked the button, then replaced the Suspense fallback with
        this content.
      </p>
    </section>
  )
}
