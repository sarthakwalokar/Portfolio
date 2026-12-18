import React from "react";
import { motion } from "framer-motion";
import "./Photography.css";

interface PhotoItem {
  title: string;
  location: string;
  film: string;
  caption: string;
  image: string;
}

const PHOTOS: PhotoItem[] = [
  {
    title: "Shibuya After Rain",
    location: "Tokyo · 35mm",
    film: "CineStill 800T",
    caption: "Neon reflections settling over quiet crosswalks past midnight.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Morning Light & Concrete",
    location: "Osaka · 50mm",
    film: "Ilford HP5",
    caption: "Brutalist shadows cutting across a neighborhood gallery.",
    image:
      "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Quiet Alleyways",
    location: "Kyoto · 35mm",
    film: "Portra 400",
    caption: "Warm cedar facades and paper lanterns at dusk.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Pacific Horizon",
    location: "Kamakura · 50mm",
    film: "Kodak Gold 200",
    caption: "Slow coastal trains and salt air on a Sunday afternoon.",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Late Studio Hours",
    location: "Nakameguro · 35mm",
    film: "Tri-X 400",
    caption: "Analog contact sheets, coffee, and ceramic glaze tests.",
    image:
      "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Golden Hour Crossing",
    location: "Ginza · 35mm",
    film: "Portra 800",
    caption: "Long shadows stretching across glass storefronts before evening.",
    image:
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=900&q=80",
  },
];

export const Photography: React.FC = () => {
  const repeated = [...PHOTOS, ...PHOTOS];

  return (
    <section className="photography-section" aria-label="Hobby Photography">
      <div className="container">
        <motion.div
          className="photography-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="photography-header-left">
            <span className="eyebrow">HOBBY</span>
            <h2 className="section-heading">
              <span className="serif-italic">Photography</span> &amp; 35mm film.
            </h2>
          </div>
          <p className="photography-header-right">
            Outside of product work, I shoot 35mm film around Tokyo and Osaka—capturing quiet
            light, architecture, and everyday stillness.
          </p>
        </motion.div>
      </div>

      <div className="photography-marquee-outer">
        <div className="photography-track">
          {repeated.map((photo, idx) => (
            <article key={`${photo.title}-${idx}`} className="photo-card">
              <div className="photo-frame">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="photo-img"
                  loading="lazy"
                />
                <span className="photo-badge">{photo.film}</span>
              </div>
              <div className="photo-meta">
                <span className="photo-location">{photo.location}</span>
                <h3 className="photo-title">{photo.title}</h3>
                <p className="photo-caption">{photo.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
