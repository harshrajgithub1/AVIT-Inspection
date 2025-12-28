"use client";

import React from "react";
import Link from "next/link";

const images = [
  "assets/img/AITphoto/AUx transformer.jpg",
  "assets/img/AITphoto/coating check.jpeg",
  "assets/img/AITphoto/Column.jpeg",
  "assets/img/AITphoto/continuity check.jpg",
  "assets/img/AITphoto/DENSITY CHECK.jpeg",
  "assets/img/AITphoto/densityCheck.jpg",
  "assets/img/AITphoto/dft check.jpeg",
  "assets/img/AITphoto/DFT-05.jpeg",
  "assets/img/AITphoto/DFT-06.jpeg",
  "assets/img/AITphoto/DFT.jpeg",
  "assets/img/AITphoto/ELECTRICAL INSPECTION.jpeg",
  "assets/img/AITphoto/Electrostatic ring insulation.jpg",
  "assets/img/AITphoto/EXPEDITING.jpeg",
  "assets/img/AITphoto/FIt up inspection.jpeg",
  "assets/img/AITphoto/Flanges dimension.jpeg",
  "assets/img/AITphoto/FLANGES.jpeg",
  "assets/img/AITphoto/Flash testing module.jpeg",
  "assets/img/AITphoto/GI  AUDIT.jpeg",
  "assets/img/AITphoto/Gi material INSPECTION.jpeg",
  "assets/img/AITphoto/GI PROCEDURE CHECK.jpeg",
  "assets/img/AITphoto/GI PROCESS AUDIT.jpeg",
  "assets/img/AITphoto/GI TUB.jpeg",
  "assets/img/AITphoto/HV -IR.jpg",
  "assets/img/AITphoto/HYDRO TEST.jpeg",
  "assets/img/AITphoto/IMPACT SAMPLE.jpeg",
  "assets/img/AITphoto/ir testing.jpg",
  "assets/img/AITphoto/LASER CUTTING.jpeg",
  "assets/img/AITphoto/Lighting Pole.jpeg",
  "assets/img/AITphoto/mass of zinc.jpg",
  "assets/img/AITphoto/material inspection.jpeg",
  "assets/img/AITphoto/MODULE VISUAL INSPECTION.jpg",
  "assets/img/AITphoto/module visual.jpeg",
  "assets/img/AITphoto/MPI CALIBRATION.jpeg",
  "assets/img/AITphoto/MPI.jpeg",
  "assets/img/AITphoto/MPT PROCEDURE.jpeg",
  "assets/img/AITphoto/MPT.jpeg",
  "assets/img/AITphoto/pipe inspection.jpeg",
  "assets/img/AITphoto/PIPE SPOOL.jpeg",
  "assets/img/AITphoto/PROTO INSPECTION.jpeg",
  "assets/img/AITphoto/RADIANT MODULE.jpeg",
  "assets/img/AITphoto/RADIATOR-02.jpeg",
  "assets/img/AITphoto/radiator-4.jpeg",
  "assets/img/AITphoto/RADIATOR.jpeg",
  "assets/img/AITphoto/Rafter.jpeg",
  "assets/img/AITphoto/road Side safty railing.jpeg",
  "assets/img/AITphoto/SHAFT.jpeg",
  "assets/img/AITphoto/Testing sample.jpeg",
  "assets/img/AITphoto/torsion test.jpg",
  "assets/img/AITphoto/uniformity check.jpg",
  "assets/img/AITphoto/UT.jpeg",
  "assets/img/AITphoto/vechicle inspection-2.jpeg",
  "assets/img/AITphoto/vechicle inspection-3.jpeg",
  "assets/img/AITphoto/vechicle inspection.jpeg",
  "assets/img/AITphoto/vector group check.jpg",
  "assets/img/AITphoto/visual inspection-6.jpeg",
  "assets/img/AITphoto/visual inspection.jpeg",
  "assets/img/AITphoto/WELD THICKNESS CHECK.jpeg",
  "assets/img/AITphoto/WET LEAKAGE TEST.jpg",

  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.48.41 AM.jpeg",
  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.48.41 AM (2).jpeg",
  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.48.41 AM (1).jpeg",
  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.43.36 AM.jpeg",
  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.06.11 AM.jpeg",
  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.03.04 AM.jpeg",
  "assets/img/AITphoto/WhatsApp Image 2025-12-24 at 12.02.13 AM.jpeg",
];

const Gallery = () => {
  return (
    <>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: 'url("/assets/img/bg/breadcumb-bg.jpg")' }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Gallery</h1>
            <ul className="breadcumb-menu">
              <li>
                <a href="/">Home</a>
              </li>
              <li>Gallery</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="space-top space-extra-bottom">
        <div className="container">
          <div className="row gy-4">
            {images.map((img, index) => (
              <div className="col-md-6 col-xl-4" key={index}>
                <div className="gallery-card">
                  <div className="gallery-img">
                    <img src={img} alt="gallery image" />
                    <a href={img} className="play-btn style3 popup-image">
                      <i className="far fa-plus" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
