"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ContactForm } from "@/components/shared/contact-form";
import {
  homeActivities,
  homeNotices,
  homeTeachers,
  homeToppers,
  homeValues,
} from "@/data/home";
import { assetPath } from "@/lib/constants/assets";

export function HomePageContent() {
  const router = useRouter();

  return (
    <>
      <section className="notice-section">
        <div className="container">
          <h2>Latest Notice &amp; Circulars</h2>
          <div className="notice-grid">
            {homeNotices.map(([day, title], index) => (
              <Link
                className="notice-card"
                href="/academics"
                key={`${day}-${index}`}
              >
                <span>
                  <strong>{day}</strong>
                  <small>2024</small>
                </span>
                <span>
                  <b>{title}</b>
                  <small>Academics</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="school-about">
        <div className="container">
          <h2>About Our School</h2>
          <p>
            Vision of C.P.S. is to inspire young minds to learn with devotion,
            act with discipline and later serve with a sense of social
            responsibility, tempered with good manners, aesthetic sense and
            pride so that students have self confidence and constructive
            leadership qualities.
          </p>
        </div>
      </section>
      <section className="home-messages">
        <div className="container">
          <div className="home-message">
            <div>
              <h2>Principal Message</h2>
              <p>
                Central Public School was established in 1994 in a rented
                building at Sarfuddinpur, Near P.W.D. Office, Azamgarh. At
                present the School is functioning in a calm and quiet atmosphere
                in its sprawling campus of more than two acres having its own
                building at Jafarpur, Near Kanshiram Awas Colony, Azamgarh,
                which is four kilometers away from the Azamgarh City having
                students&apos; strength of over two thousand C.P.S. has carved
                out a proud place amongst the premier schools of the District.
              </p>
              <button type="button" onClick={() => router.push("/principal")}>
                Read More
              </button>
            </div>
            <img
              src={assetPath("034af.png")}
              alt="Miss Rekha Singh, Principal"
            />
          </div>
          <div className="home-message reverse">
            <img
              src={assetPath("57e36.png")}
              alt="Founder of Central Public School"
            />
            <div>
              <h2>Founder Message</h2>
              <p>
                Central Public School was established in 1994 in a rented
                building at Sarfuddinpur, Near P.W.D. Office, Azamgarh. At
                present the School is functioning in a calm and quiet atmosphere
                in its sprawling campus of more than two acres having its own
                building at Jafarpur, Near Kanshiram Awas Colony, Azamgarh,
                which is four kilometers away from the Azamgarh City having
                students&apos; strength of over two thousand C.P.S. has carved
                out a proud place amongst the premier schools of the District.
              </p>
              <button type="button" onClick={() => router.push("/founder")}>
                Read More
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="teachers-section">
        <div className="container">
          <h2>Respected Teachers</h2>
          <p>
            We&apos;re a group of passionate individuals—designers, strategists,
            and builders—united by a shared vision and a drive to create
            purposeful, human-centered experiences. Each of us brings a unique
            voice to the table, and together, we make it all happen.
          </p>
          <div className="teacher-grid">
            {homeTeachers.map((image, index) => (
              <img
                src={assetPath(image)}
                alt={`Central Public School teacher ${index + 1}`}
                key={`${image}-${index}`}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="value-section">
        <div className="container home-values">
          {homeValues.map(([title, text], index) => (
            <div key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="toppers-section">
        <div className="container">
          <h2>Our Toppers From</h2>
          <div className="topper-grid">
            {homeToppers.map(([image, name, score], index) => (
              <div className="topper-card" key={`${name}-${index}`}>
                <img src={assetPath(image)} alt={name} />
                <div>
                  <strong>{name}</strong>
                  <small>Roll No. {111547852 + index}</small>
                  <b>{score}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="facilities-section">
        <div className="container">
          <h2>Learning Facilities</h2>
          <img
            src={assetPath("de3dc.png")}
            alt="Library, laboratories, computer facilities and school activities"
          />
        </div>
      </section>
      <section className="activities-section">
        <div className="container">
          <h2>Our Activities</h2>
          <div className="activity-grid">
            {homeActivities.map(([image, title]) => (
              <div key={title}>
                <img src={assetPath(image)} alt={title} />
                <h3>{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="contact-section" id="contact">
        <div className="container contact-layout">
          <ContactForm variant="school" />
        </div>
      </section>
    </>
  );
}