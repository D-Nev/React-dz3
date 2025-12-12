import "./StepsSection.css";
import { StepItem } from "./StepItem.jsx";

export function StepsSection({ steps }) {
    return (
        <section className="steps">
            <h3 className="steps-title">Послідовність приготування</h3>
            <ol className="steps-list">
                {steps.map((step, index) => (
                    <StepItem key={index} index={index + 1} text={step} />
                ))}
            </ol>
        </section>
    );
}