import { useState } from "react";
import Form from "./components/Form";
import Output from "./components/Output";
import Loader from "./components/Loader";

export default function App() {
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async (formData) => {
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/generate", {
      method: "POST",
      body: formData
    });

    console.log(res)
    const data = await res.json();
    console.log(data)
    setLetter(data.letter);
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>AI Cover Letter Generator</h1>
      <Form onGenerate={generate} />
      {loading && <Loader />}
      {letter && <Output text={letter} />}
    </div>
  );
}
