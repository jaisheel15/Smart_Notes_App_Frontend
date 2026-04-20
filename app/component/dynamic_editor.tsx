"use client";

import dynamic from "next/dynamic";

export const Editor = dynamic(() => import("./editor_comp"), { ssr: false });