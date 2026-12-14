import { createRoot } from "react-dom/client";
import "../../css/cellcore.css";
import { FolioRoom } from "../folioroom/FolioRoom";
import "../../css/folio-room.css";
import { CertificateMarquee, LivingServices, LivingStudio } from "../living/LivingStudio";
import "../../css/living-studio.css";

const folioRoomMount = document.getElementById("folioRoomRoot");
if (folioRoomMount) createRoot(folioRoomMount).render(<FolioRoom />);

const certificatesMount = document.getElementById("certificatesRoot");
if (certificatesMount) createRoot(certificatesMount).render(<CertificateMarquee />);

const livingMount = document.getElementById("livingRoot");
if (livingMount) createRoot(livingMount).render(<LivingStudio />);

const servicesMount = document.getElementById("servicesRoot");
if (servicesMount) createRoot(servicesMount).render(<LivingServices />);
