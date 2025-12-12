import "./StepItem.css";

export function StepItem({ index, text }) {
    return (
        <li className="step-item">
            <div className="step-badge">{index}</div>
            <p className="step-text">{text}</p>
        </li>
    );
}