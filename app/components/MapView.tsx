"use client";
import dynamic from "next/dynamic";
const LeafletMap = dynamic(() => import("./MapClient"), { ssr: false });
export default function MapView() { return <LeafletMap />; }
