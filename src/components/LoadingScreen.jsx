import DynamicUniversityLogo from './DynamicUniversityLogo';

/**
 * Full-white minimalist Loading Page for Dynamic University.
 */
export default function LoadingScreen() {
  return (
    <div className="du-loading-screen" role="status" aria-live="polite" aria-label="Loading Dynamic University">
      <div className="du-loading-minimal">
        <div className="du-loading-logo-wrap">
          <DynamicUniversityLogo size={76} />
        </div>
        <h1 className="du-loading-title">DYNAMIC UNIVERSITY</h1>
        <div className="du-loading-spinner" aria-hidden="true" />
      </div>
    </div>
  );
}
