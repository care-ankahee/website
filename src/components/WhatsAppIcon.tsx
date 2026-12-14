export default function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M20.9 11.7a8.9 8.9 0 0 1-13.2 7.8L3 21l1.5-4.6a8.9 8.9 0 1 1 16.4-4.7Z" />
      <path d="M8.4 7.9c.4-.4.9-.2 1.1.2l.8 1.7c.1.3 0 .6-.5 1.1.6 1.3 1.6 2.3 3 2.9.5-.5.8-.9 1.2-.7l1.6.8c.6.3.4 1.3-.1 1.7-.6.5-1.5.6-2.4.3-2.6-.7-5.1-3.2-5.6-5.7-.2-.9.2-1.8.9-2.3Z" />
    </svg>
  );
}
