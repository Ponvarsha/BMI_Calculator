import { useState } from "react";
import bgImage from "../assets/pinky.jpg";
import normalImg from "../assets/normal.avif";
import obeseImg from "../assets/obese.jpg";
import cryImg from "../assets/cry.webp";
import underImg from "../assets/under.png";

function BMICalculator() {
  const [name, setName] = useState("");   // ✅ added name state
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [bmiImage, setBmiImage] = useState(null);

  const calculateBMI = () => {
    if (!name || !weight || !height) {
      alert("Please enter name, weight and height");
      return;
    }

    const heightInMeters = height / 100;

    const bmiValue = parseFloat(
      (weight / (heightInMeters * heightInMeters)).toFixed(2)
    );

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setCategory("Underweight");
      setBmiImage(underImg);
    } 
    else if (bmiValue < 25) {
      setCategory("Normal weight");
      setBmiImage(normalImg);
    } 
    else if (bmiValue < 30) {
      setCategory("Overweight");
      setBmiImage(cryImg);
    } 
    else {
      setCategory("Obese");
      setBmiImage(obeseImg);
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.2)",
          backdropFilter: "blur(10px)",
          padding: "40px",
          borderRadius: "20px",
          width: "350px",
          textAlign: "center",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
        }}
      >

        {/* Hide heading after calculation */}
        {bmi === null ? <h2>BMI Calculator</h2> : null}

        {/* ✅ Name Text Box */}
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <br /><br />

        <button
          onClick={calculateBMI}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "30px",
            border: "none",
            background: "linear-gradient(45deg, #ff6ec4, #7873f5)",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Calculate BMI
        </button>

        {bmi !== null ? (
          <>
            <h3 style={{ marginTop: "20px" }}>BMI: {bmi}</h3>
            <h3>Category: {category}</h3>

            {bmiImage ? (
              <img
                src={bmiImage}
                alt="BMI Result"
                style={{
                  width: "180px",
                  marginTop: "15px",
                  borderRadius: "15px"
                }}
              />
            ) : null}
          </>
        ) : null}

      </div>
    </div>
  );
}

export default BMICalculator;