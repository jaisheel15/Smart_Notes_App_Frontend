import { Editor } from "../component/dynamic_editor";


export default function App() {
    
    return (
        <div className=" scrollbar-theme h-screen w-screen overflow-x-auto flex items-center justify-center ">
           <div>
           </div>
           <div className="h-full w-full">
            <Editor />

           </div>
        </div>
    );
}