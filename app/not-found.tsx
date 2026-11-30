import React from "react";
import Link from "next/link";
import { Compass, Mountain, ArrowRight } from "lucide-react";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <div className={styles.notFoundWrapper}>
      <div className="site-container">
        <div className={styles.centerCard}>
          <div className="topo-contour-bg" />

          <div className={styles.content}>
            <div className={styles.altitudeMarker}>
              <Mountain size={16} />
              <span>WAYPOINT UNCHARTED • OFF-TRAIL</span>
            </div>

            <span className={styles.errorCode}>404</span>
            <h1 className={styles.title}>Lost on the Trail</h1>
            <p className={styles.lead}>
              The path you followed does not exist on our topographic survey map. High-altitude mountain trails occasionally shift with seasonal rockfall or heavy snow.
            </p>

            <div className={styles.btnRow}>
              <Link href="/" className="btn-primary" data-cursor="Base Camp">
                <Compass size={18} />
                <span>Return to Base Camp</span>
              </Link>
              <Link href="/destinations" className="btn-secondary" data-cursor="Atlas">
                <span>View Expedition Atlas</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
