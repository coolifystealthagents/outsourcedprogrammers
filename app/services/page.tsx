import { PublishedServiceDirectory } from "./published-service-catalog";
import {Header,Footer} from '../components.directory';
import {RefreshServices} from '../refresh-experience.directory';
export const metadata={title:'Services',description:"Add capacity where your product needs it: frontend, APIs, platforms, data, quality assurance, and maintenance. Every engagement starts with the stack, acceptance checks, and an accountable reviewer.",alternates:{canonical:'/services'}};
export default function Services(){return <><Header/><main id="main-content"><RefreshServices/><></></main><Footer/></>;}
