import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ResourceLink, Tags } from "./PortfolioUI";
export function ProjectDetailDialog({ project, onClose }) {
  const ref = useRef(null);
  const containFocus = (event) => {
    if (event.key !== "Tab") return;
    const controls = [
      ...ref.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
      ),
    ];
    const first = controls[0],
      last = controls[controls.length - 1];
    if (!first) {
      event.preventDefault();
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  useEffect(() => {
    if (!project) return;
    const dialog = ref.current,
      trigger = document.activeElement,
      previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [project]);
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onKeyDown={containFocus}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const r = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      {project && (
        <>
          <div className="dialog-top">
            <span className="eyebrow">Project overview</span>
            <button
              className="icon-button"
              onClick={onClose}
              aria-label="Close project details"
              autoFocus
            >
              <X size={20} />
            </button>
          </div>
          <h2 id="project-dialog-title">{project.name}</h2>
          <p className="dialog-summary">{project.summary}</p>
          <img
            className="dialog-image"
            src={project.image}
            alt={`${project.name} interface`}
            width="1200"
            height="675"
          />
          <h3>The build</h3>
          <Tags items={project.needsReview ? [] : project.tech} />
          <h3>My contribution</h3>
          {project.needsReview ? (
            <p>
              More information will be added once the project content is ready.
            </p>
          ) : (
            <ul className="project-highlights">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <div className="button-row">
            {project.resources.map(([label, href]) => (
              <ResourceLink key={href} href={href}>
                {label}
              </ResourceLink>
            ))}
          </div>
        </>
      )}
    </dialog>
  );
}
