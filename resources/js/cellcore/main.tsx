import { createRoot } from "react-dom/client";
import "../../css/cellcore.css";
import { FolioRoom } from "../folioroom/FolioRoom";
import "../../css/folio-room.css";
import { LivingServices, LivingStudio } from "../living/LivingStudio";
import "../../css/living-studio.css";

const folioRoomMount = document.getElementById("folioRoomRoot");
if (folioRoomMount) createRoot(folioRoomMount).render(<FolioRoom />);

const livingMount = document.getElementById("livingRoot");
if (livingMount) createRoot(livingMount).render(<LivingStudio />);

const servicesMount = document.getElementById("servicesRoot");
if (servicesMount) createRoot(servicesMount).render(<LivingServices />);
