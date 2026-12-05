"use client";
import Link from "next/link";

import { useState } from "react";

const devices = [
  { slug: "gt06n-2g", name: "GT06N 2G" },
  { slug: "gt06n-4g", name: "GT06N 4G" },
  { slug: "ev402", name: "EV402" },
  { slug: "ev404", name: "EV404" },
  { slug: "j16pro-max", name: "J16PRO Max" },
  { slug: "ak300", name: "AK300" },
  { slug: "b100", name: "B100" },
  { slug: "ev505", name: "EV505" },
  { slug: "tk303", name: "TK303" },
  { slug: "obd22", name: "OBD22" },
  { slug: "obd-vl505", name: "OBD VL505" },
  { slug: "qbit", name: "QBIT" },
  { slug: "w15l", name: "W15L" },
  { slug: "at4", name: "AT4" },
  { slug: "at4-plus", name: "AT4 PLUS" },
];

export default function ComparisonPage() {
  const [firstDevice, setFirstDevice] = useState("");
  const [secondDevice, setSecondDevice] = useState("");

  const canCompare =
    firstDevice !== "" &&
    secondDevice !== "" &&
    firstDevice !== secondDevice;

  const selectStyle: React.CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    padding: "16px",
    border: "1px solid #cbd5e1",
    borderRadius: "12px",
    background: "#ffffff",
    color: "#172554",
    fontSize: "16px",
    fontWeight: 700,
  };

  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        boxSizing: "border-box",
        background: "#f5f7fb",
        padding: "40px 16px",
        color: "#172554",
      }}
    >
      {/* صندوق اختيار ومقارنة الأجهزة */}
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "28px 22px",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "24px",
          boxShadow: "0 8px 30px rgba(15, 23, 42, 0.07)",
        }}
      >
        <header style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "42px", marginBottom: "10px" }}>
            ⚖️
          </div>

          <h1
            style={{
              fontSize: "clamp(26px, 5vw, 38px)",
              lineHeight: 1.6,
              fontWeight: 900,
              margin: 0,
            }}
          >
            قارن بين أجهزة GPS
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "16px",
              lineHeight: 2,
              margin: "10px 0 0",
            }}
          >
            اختار جهازين واعرف الفرق بينهما بالتفصيل قبل ما تقرر
            الجهاز الأنسب ليك.
          </p>
        </header>

        {/* اختيار الجهاز الأول */}
        <div style={{ marginBottom: "22px" }}>
          <label
            htmlFor="first-device"
            style={{
              display: "block",
              fontWeight: 800,
              marginBottom: "10px",
              fontSize: "17px",
            }}
          >
            الجهاز الأول
          </label>

          <select
            id="first-device"
            value={firstDevice}
            onChange={(event) => {
              const selected = event.target.value;
              setFirstDevice(selected);

              if (selected === secondDevice) {
                setSecondDevice("");
              }
            }}
            style={selectStyle}
          >
            <option value="">اختار الجهاز الأول</option>

            {devices.map((device) => (
              <option key={device.slug} value={device.slug}>
                {device.name}
              </option>
            ))}
          </select>
        </div>

        {/* اختيار الجهاز الثاني */}
        <div style={{ marginBottom: "24px" }}>
          <label
            htmlFor="second-device"
            style={{
              display: "block",
              fontWeight: 800,
              marginBottom: "10px",
              fontSize: "17px",
            }}
          >
            الجهاز الثاني
          </label>

          <select
            id="second-device"
            value={secondDevice}
            onChange={(event) => setSecondDevice(event.target.value)}
            style={selectStyle}
          >
            <option value="">اختار الجهاز الثاني</option>

            {devices.map((device) => (
              <option
                key={device.slug}
                value={device.slug}
                disabled={device.slug === firstDevice}
              >
                {device.name}
              </option>
            ))}
          </select>
        </div>

        {/* زر بدء المقارنة */}
        {canCompare ? (
          <Link
            href={`/comparison/${firstDevice}/${secondDevice}`}
            style={{
              display: "block",
              width: "100%",
              boxSizing: "border-box",
              textAlign: "center",
              textDecoration: "none",
              background: "#172554",
              color: "#ffffff",
              borderRadius: "16px",
              padding: "18px 20px",
              fontSize: "19px",
              fontWeight: 900,
              boxShadow: "0 8px 20px rgba(23, 37, 84, 0.18)",
            }}
          >
            ⚖️ ابدأ المقارنة
          </Link>
        ) : (
          <div
            style={{
              width: "100%",
              boxSizing: "border-box",
              textAlign: "center",
              background: "#f1f5f9",
              color: "#64748b",
              borderRadius: "16px",
              padding: "18px 20px",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            اختار جهازين مختلفين لبدء المقارنة
          </div>
        )}
      </div>

      {/* زر شرح وحلول GPS خارج صندوق المقارنة */}
      <div
        style={{
          maxWidth: "760px",
          width: "100%",
          margin: "16px auto 0",
        }}
      >
        <Link
          href="/solutions-gps"
          style={{
            display: "block",
            width: "100%",
            boxSizing: "border-box",
            textAlign: "center",
            textDecoration: "none",
            background: "#0f766e",
            color: "#ffffff",
            borderRadius: "16px",
            padding: "18px 20px",
            fontSize: "19px",
            fontWeight: 900,
            boxShadow: "0 8px 20px rgba(15, 118, 110, 0.2)",
          }}
        >
          📚 شرح وحلول GPS
        </Link>

        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            fontSize: "14px",
            lineHeight: 1.9,
            marginTop: "12px",
          }}
        >
          شروحات وحلول لمشاكل أجهزة التتبع GPS، في مكان واحد.
        </p>
      </div>
    </main>
  );
}
