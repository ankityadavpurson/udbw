// The app mark, in the text colour of the theme.
export default function Logo({ className = 'h-4 w-4' }) {
  return (
    <svg className={`shrink-0 text-app-text ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 2H2v8h2V2zm16 0h2v8h-2V2zm-6 6h-4V2H4v2h4v4H4v2h4v4H4v2h4v4H4v2h6v-6h4v6h2v-6h4v-2h-4v-4h4V8h-4V2h-2v6zm-4 6v-4h4v4h-4zM20 2h-4v2h4V2zM2 14h2v8H2v-8zm14 6h4v2h-4v-2zm6-6h-2v8h2v-8z" />
    </svg>
  );
}
