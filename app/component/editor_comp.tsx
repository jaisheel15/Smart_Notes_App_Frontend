"use client"; // this registers <Editor> as a Client Component

type NoteRequest = {
    title: string;
    content: Block[];
}


import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import "./editor.css"

import { useEditorStore } from "../store/editor_store";
import { useEffect, useState } from "react";
import { pino } from "pino";
import { Block } from "@blocknote/core";

const logger = pino();

// Our <Editor> component we can reuse later
export default function Editor_Comp() {
    // Creates a new editor instance.
    const setBlocks = useEditorStore(
        s => s.setBlocks
    );

    const [ title, seTitle ] = useState("");

    const blocks =
        useEditorStore(
            s => s.blocks
        );

    const isDirty =
        useEditorStore(
            s => s.isDirty
        );

    const setSaving =
        useEditorStore(
            s => s.setSaving
        );

    const markSaved =
        useEditorStore(
            s => s.markSaved
        );

    const editor = useCreateBlockNote();


    useEffect(() => {
        if (!isDirty) return;
        logger.info("changes detected, saving in 2s...");
        let timer = setTimeout(async () => {
            setSaving(true);
            logger.info("saving.....");
            try {
                await fetch("http://localhost:8080/notes", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        title: title,
                        content: blocks
                    } as NoteRequest)
                })
                markSaved();
            } catch (error) {
                logger.error({
                    message: "failed to save",
                    error
                });
            }
            finally {
                setSaving(false);
                logger.info("saved!")
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [
        blocks,title ,  isDirty
    ])



    // Renders the editor instance using a React component.
    return (
        <div className="editor-theming h-full w-full p-2 rounded-lg">

            <div>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => seTitle(e.target.value)}
                    className="title-input mb-2 w-full text-2xl font-bold focus:outline-none"
                />
            </div>

            <div className="h-full w-full rounded-lg">
                <BlockNoteView
                    editor={editor}
                    onChange={() => {

                        setBlocks(editor.document);
                        console.log("document changed", editor.document);
                    }}
                />
            </div>
        </div>
    )
}