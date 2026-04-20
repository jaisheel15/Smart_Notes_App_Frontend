import { Block } from "@blocknote/core";
import { create } from "zustand";

type EditorStore = {
    blocks: Block[];

    isDirty: boolean;

    isSaving: boolean;

    setBlocks: (
        blocks: Block[]
    ) => void;

    setSaving: (
        saving: boolean
    ) => void;

    markSaved : () => void;
}

export const useEditorStore =
    create<EditorStore>((set) => ({

        blocks: [],

        isDirty: false,

        isSaving: false,

        setBlocks: (blocks) =>
            set({
                blocks,
                isDirty: true
            }),

        setSaving: (saving) =>
            set({
                isSaving: saving
            }),

        markSaved: () =>
            set({
                isDirty: false
            })

    }))