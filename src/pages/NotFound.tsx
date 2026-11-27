import { Link } from "react-router-dom";
import { ButtonLink } from "../components/Shared";
export function NotFoundPage(){return <div className="not-found container"><span className="eyebrow">404 · NOT FOUND</span><h1>That page has moved.</h1><p>Try returning to the homepage or exploring the services and areas pages.</p><ButtonLink to="/">Back to home</ButtonLink></div>}
