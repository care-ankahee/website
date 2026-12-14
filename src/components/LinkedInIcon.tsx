import { FaLinkedin } from 'react-icons/fa6';

export default function LinkedInIcon({ size = 18 }: { size?: number }) {
  return <FaLinkedin size={size} aria-hidden="true" focusable="false" style={{ flexShrink: 0 }} />;
}
