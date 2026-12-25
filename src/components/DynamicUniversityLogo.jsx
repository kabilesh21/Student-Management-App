/**
 * Official Dynamic University Logo Image.
 */
export default function DynamicUniversityLogo({ size = 48, className = '' }) {
  return (
    <img
      src="/du-logo.png"
      alt="Dynamic University"
      width={size}
      height={size}
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'block',
        background: '#ffffff',
        borderRadius: 6,
      }}
    />
  );
}
