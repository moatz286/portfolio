/* Small building blocks shared across pages. */

/** Mono DICOM-style section eyebrow, e.g. "(0010,0010) ABOUT" */
export function Eyebrow({ tag, children }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-tag">{tag}</span>
      <span className="eyebrow-line" />
      <span>{children}</span>
    </div>
  );
}

/** Corner-bracket ROI frame wrapper (the signature device) */
export function Roi({ children, className = "", style = {} }) {
  return (
    <div className={`roi ${className}`} style={style}>
      <span className="roi-c roi-tl" />
      <span className="roi-c roi-tr" />
      <span className="roi-c roi-bl" />
      <span className="roi-c roi-br" />
      {children}
    </div>
  );
}
