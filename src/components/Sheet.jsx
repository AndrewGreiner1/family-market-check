import { Link } from 'react-router-dom';

export function Sheet({ eyebrow, meta, title, kicker, back, children }) {
  return (
    <article className="sheet">
      <header className="sheet-header">
        {back ? (
          <p className="header-back">
            <Link to={back.to}>{back.label}</Link>
          </p>
        ) : null}
        <p className="eyebrow">{eyebrow}</p>
        {meta ? <p className="header-meta">{meta}</p> : null}
        <h1>{title}</h1>
        {kicker ? <p className="sub">{kicker}</p> : null}
      </header>
      {children}
    </article>
  );
}

export function FinePrint({ disclaimer, footer }) {
  return (
    <footer className="disclaimer">
      <p>{disclaimer}</p>
      {footer ? <p className="footer-line">{footer}</p> : null}
    </footer>
  );
}

export function Callout({ kicker, children }) {
  return (
    <div className="inset">
      <div className="callout">
        <p className="kicker">{kicker}</p>
        <p>{children}</p>
      </div>
    </div>
  );
}
