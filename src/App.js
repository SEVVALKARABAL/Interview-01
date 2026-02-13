import { useState } from "react";

function App() {
  const [nestedObjected] = useState({
    taxi: "Ücret karşılığında yolcu taşımak için lisanslı bir araç",
    food: {
      sushi:
        "Deniz ürünleri ve sebzelerle birlikte sunulan geleneksel bir Japon yemeği",
      apple: {
        Honeycrisp:
          "MAES Bahçe Araştırma Merkezi'nde geliştirilen bir elma çeşidi",
        Fuji: "Tohoku Araştırma İstasyonu'nda yetiştiriciler tarafından geliştirilen bir elma çeşidi",
      },
    },
  });

  return (
    <div style={{ margin: "auto", width: "70%", paddingTop: 40 }}>
      <DisplayNested nestedObjected={nestedObjected} />
    </div>
  );
}

const DisplayNested = ({ nestedObjected, level = 0 }) => {
  return (
    <div style={{ paddingLeft: level * 20 }}>
      {Object.entries(nestedObjected).map(([key, value]) => (
        <div key={key}>
          {typeof value === "string" ? (
            <p>
              <strong>{key}:</strong> {value}
            </p>
          ) : (
            <>
              <p>
                <strong>{key}</strong>
              </p>
              <DisplayNested nestedObjected={value} level={level + 1} />
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default App;
