import "@fontsource/chakra-petch/700.css";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "@/features/portal/gate.css";
import "@/styles/detail.css";
import { HubHeader, Contacts } from "./HubChrome";

export default function Detail({ index, children, section }) {
  return (
    <div id="uth-hub" className="paper detail v2">
      <HubHeader index={index} section={section} />
      <main className="portal-main" id="noi-dung-chinh" tabIndex={-1}>
        {children}
      </main>
      <Contacts />
    </div>
  );
}
