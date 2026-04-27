import { useState } from "react";
import "../styles/predict.css";
import PredictionForm from "../components/PredictionForm";
import ResultCard from "../components/ResultCard";

export default function Predict() {
  const [result, setResult] = useState("");
  const [probability, setProbability] = useState(0);

  return (
    <div className="container">
      <PredictionForm
        onResult={(res, prob) => {
          setResult(res);
          setProbability(prob);
        }}
      />

      <ResultCard result={result} probability={probability} />
    </div>
  );
}

