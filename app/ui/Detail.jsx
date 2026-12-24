import "@fontsource/chakra-petch/700.css";
import "../hub/gate.css";
import "./detail.css";
import PortalMenu from "./PortalMenu";
import { HubHeader, Contacts } from "./HubChrome";

export default function Detail({ index, children, section }) {
  return (
    <div id="uth-hub" className="paper detail">
      <HubHeader index={index} section={section} />
      <PortalMenu expanded />
      <main className="portal-main">{children}</main>
      <Contacts />
    </div>
  );
}
