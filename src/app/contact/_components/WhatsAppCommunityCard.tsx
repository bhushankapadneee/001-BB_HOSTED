import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import styles from "./WhatsAppCommunityCard.module.css";

export default function WhatsAppCommunityCard() {
  return (
    <a
      className={styles.card}
      href="https://chat.whatsapp.com/HTxUenS8ulE4RHGyHxvUPx"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Join Botbruz Community on WhatsApp"
    >
      <span className={styles.icon} aria-hidden="true"><FaWhatsapp /></span>
      <div className={styles.copy}>
        <h2>Join Botbruz Community</h2>
        <p>Stay connected with Botbruz for updates, events, workshops, robotics experiences and announcements.</p>
      </div>
      <span className={styles.arrow} aria-hidden="true"><FiArrowRight /></span>
    </a>
  );
}
