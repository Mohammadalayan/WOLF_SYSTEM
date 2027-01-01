import React, {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { getMuscleKnowledge } from "./muscleKnowledge.js";
import "./MuscleGuide.css";

const MODEL_PATH =
  "/models/human-muscle-rig/human-muscle-rig.glb";

const DATA_PATH =
  "/models/human-muscle-rig/human-muscle-rig.json";

const PALETTE_CELLS = 512;

function getTextValues(value) {
  if (!value) return [];

  if (typeof value === "string") {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap(getTextValues);
  }

  if (typeof value === "object") {
    return Object.values(value).flatMap(getTextValues);
  }

  return [];
}

function getMuscleName(muscle) {
  if (!muscle) return "Unknown Muscle";

  const names = getTextValues(muscle.names);

  return (
    names[0] ||
    muscle.id?.replaceAll("_", " ") ||
    "Unknown Muscle"
  );
}

function getMuscleSide(muscle) {
  if (!muscle?.side) return "";

  const side = String(muscle.side).toLowerCase();

  if (side === "l" || side === "left") return "Left";
  if (side === "r" || side === "right") return "Right";

  return muscle.side;
}

/* =========================================================
   3D ANATOMY MODEL
========================================================= */

function AnatomyModel({
  structures,
  selectedMuscle,
  onSelect,
}) {
  const [model, setModel] = useState(null);
  const selectedCellUniform = useRef({ value: -1 });

  const muscleByCell = useMemo(() => {
    const map = new Map();

    structures.forEach((muscle) => {
      if (Number.isFinite(Number(muscle.cell))) {
        const cell = Number(muscle.cell);

        // Keep the first structure for a palette cell.
        if (!map.has(cell)) {
          map.set(cell, muscle);
        }
      }
    });

    return map;
  }, [structures]);

  useEffect(() => {
    let active = true;

    const loader = new GLTFLoader();

    loader.load(
      MODEL_PATH,
      (gltf) => {
        if (!active) return;

        const scene = gltf.scene;

        scene.traverse((object) => {
          if (!object.isMesh) return;

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          const hasMuscleMaterial = materials.some(
            (material) => material?.name === "muscles"
          );

          // Hide bones, connective tissue and outer shell.
          object.visible = hasMuscleMaterial;

          if (!hasMuscleMaterial) return;

          materials.forEach((material) => {
            if (material.name !== "muscles") return;

            material.onBeforeCompile = (shader) => {
              shader.uniforms.uWolfSelectedCell =
                selectedCellUniform.current;

              shader.vertexShader = shader.vertexShader.replace(
                "#include <common>",
                `
                #include <common>
                varying vec2 vWolfUv;
                `
              );

              shader.vertexShader = shader.vertexShader.replace(
                "#include <uv_vertex>",
                `
                #include <uv_vertex>
                vWolfUv = vMapUv;
                `
              );

              shader.fragmentShader =
                shader.fragmentShader.replace(
                  "#include <common>",
                  `
                  #include <common>
                  uniform float uWolfSelectedCell;
                  varying vec2 vWolfUv;
                  `
                );

              shader.fragmentShader =
                shader.fragmentShader.replace(
                  "#include <map_fragment>",
                  `
                  #include <map_fragment>

                  float wolfCell = floor(
                    vWolfUv.x * ${PALETTE_CELLS.toFixed(1)}
                  );

                  if (
                    uWolfSelectedCell >= 0.0 &&
                    abs(wolfCell - uWolfSelectedCell) < 0.5
                  ) {
                    diffuseColor.rgb = mix(
                      diffuseColor.rgb,
                      vec3(0.0, 0.85, 1.0),
                      0.78
                    );
                  }
                  `
                );
            };

            material.customProgramCacheKey = () =>
              "wolf-muscle-highlight-v2";

            material.needsUpdate = true;
          });
        });

        setModel(scene);
      },
      undefined,
      (error) => {
        console.error("WOLF model loading error:", error);
      }
    );

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    selectedCellUniform.current.value =
      selectedMuscle?.cell ?? -1;
  }, [selectedMuscle]);

  const handleMuscleClick = (event) => {
    event.stopPropagation();

    /*
      Check all intersections instead of relying only on
      the first hit. This helps when multiple surfaces or
      overlapping model parts are involved.
    */

    const intersections = event.intersections || [];

    for (const intersection of intersections) {
      if (!intersection.uv) continue;

      const cell = Math.round(
        intersection.uv.x * PALETTE_CELLS - 0.5
      );

      const muscle = muscleByCell.get(cell);

      if (muscle) {
        onSelect(muscle);
        return;
      }
    }

    // Fallback to the direct intersection UV.
    if (event.uv) {
      const cell = Math.round(
        event.uv.x * PALETTE_CELLS - 0.5
      );

      const muscle = muscleByCell.get(cell);

      if (muscle) {
        onSelect(muscle);
        return;
      }
    }

    console.warn("WOLF: No muscle matched this click.", {
      uv: event.uv,
      intersections: intersections.length,
    });
  };

  if (!model) return null;

  return (
    <primitive
      object={model}
      position={[0, -0.9, 0]}
      onClick={handleMuscleClick}
    />
  );
}

/* =========================================================
   MUSCLE DETAILS PANEL
========================================================= */

function MuscleDetails({ muscle, onClear }) {
  if (!muscle) {
    return (
      <div className="wolf-empty-details">
        <div className="wolf-empty-icon">
          <i className="fa-solid fa-hand-pointer" />
        </div>

        <h3>Select a Muscle</h3>

        <p>
          Click a muscle on the 3D body or search for
          its name to explore its details.
        </p>
      </div>
    );
  }

  const knowledge = getMuscleKnowledge(muscle.id);

  const anatomy = knowledge?.anatomy || {};

  const functions =
    anatomy.functions || knowledge?.functions || [];

  const exercises = knowledge?.exercises || [];

  const category =
    knowledge?.category ||
    getTextValues(muscle.group).join(", ") ||
    "Muscle";

  return (
    <div className="wolf-muscle-details">
      <div className="wolf-details-top">
        <span className="wolf-details-label">
          MUSCLE PROFILE
        </span>

        <button
          className="wolf-clear-button"
          onClick={onClear}
          aria-label="Clear selection"
        >
          <i className="fa-solid fa-xmark" />
        </button>
      </div>

      <div className="wolf-muscle-heading">
        <div>
          <h2>{knowledge?.commonName || getMuscleName(muscle)}</h2>

          {knowledge?.arabicName && (
            <p className="wolf-arabic-name">
              {knowledge.arabicName}
            </p>
          )}
        </div>

        <span className="wolf-muscle-side">
          {getMuscleSide(muscle) || "Muscle"}
        </span>
      </div>

      <div className="wolf-muscle-category">
        <i className="fa-solid fa-layer-group" />
        {category}
      </div>

      {knowledge?.overview && (
        <section className="wolf-detail-section">
          <h3>
            <i className="fa-solid fa-circle-info" />
            Overview
          </h3>

          <p>{knowledge.overview}</p>
        </section>
      )}

      {(anatomy.origin || anatomy.insertion) && (
        <section className="wolf-detail-section">
          <h3>
            <i className="fa-solid fa-bone" />
            Anatomy
          </h3>

          {anatomy.origin && (
            <div className="wolf-detail-item">
              <span>Origin</span>
              <p>{anatomy.origin}</p>
            </div>
          )}

          {anatomy.insertion && (
            <div className="wolf-detail-item">
              <span>Insertion</span>
              <p>{anatomy.insertion}</p>
            </div>
          )}
        </section>
      )}

      {functions.length > 0 && (
        <section className="wolf-detail-section">
          <h3>
            <i className="fa-solid fa-arrows-up-down-left-right" />
            Functions
          </h3>

          <ul className="wolf-detail-list">
            {functions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {exercises.length > 0 && (
        <section className="wolf-detail-section">
          <h3>
            <i className="fa-solid fa-dumbbell" />
            Recommended Exercises
          </h3>

          <div className="wolf-exercise-list">
            {exercises.map((exercise, index) => (
              <div
                className="wolf-exercise-item"
                key={exercise.id || index}
              >
                <div className="wolf-exercise-icon">
                  <i className="fa-solid fa-dumbbell" />
                </div>

                <div className="wolf-exercise-info">
                  <strong>
                    {exercise.name || "Exercise"}
                  </strong>

                  <span>
                    {exercise.level || "Training"}
                    {exercise.sets
                      ? ` · ${exercise.sets} sets`
                      : ""}
                    {exercise.reps
                      ? ` · ${exercise.reps} reps`
                      : ""}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {knowledge?.trainingNotes && (
        <section className="wolf-training-note">
          <div className="wolf-note-icon">
            <i className="fa-solid fa-lightbulb" />
          </div>

          <div>
            <strong>Training Note</strong>
            <p>{knowledge.trainingNotes}</p>
          </div>
        </section>
      )}

      {!knowledge && (
        <div className="wolf-data-notice">
          <i className="fa-solid fa-circle-info" />

          <p>
            Detailed training information for this muscle
            is not available yet. The anatomical structure
            was identified from the 3D model.
          </p>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function MuscleGuide() {
  const [muscleData, setMuscleData] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedMuscle, setSelectedMuscle] = useState(null);
  const [dataError, setDataError] = useState("");
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(DATA_PATH)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load muscle data.");
        }

        return response.json();
      })
      .then((data) => {
        if (active) setMuscleData(data);
      })
      .catch((error) => {
        console.error(error);

        if (active) {
          setDataError(error.message);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const muscles = useMemo(() => {
    return (muscleData?.structures || []).filter(
      (structure) => structure.layer === "muscles"
    );
  }, [muscleData]);

  const filteredMuscles = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return [];

    return muscles.filter((muscle) => {
      const searchableText = [
        muscle.id,
        ...getTextValues(muscle.names),
        ...getTextValues(muscle.group),
      ]
        .join(" ")
        .toLowerCase()
        .replaceAll("_", " ");

      return searchableText.includes(query);
    });
  }, [muscles, search]);

  const selectMuscle = (muscle) => {
    setSelectedMuscle(muscle);
    setSearch("");
    setShowResults(false);
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setShowResults(true);
  };

  return (
    <main className="wolf-muscle-page">
      {/* HEADER */}

      <header className="wolf-muscle-header">
        <div className="wolf-header-title">
          <div className="wolf-header-icon">
            <i className="fa-solid fa-person" />
          </div>

          <div>
            <span className="wolf-eyebrow">
              WOLF PERFORMANCE SYSTEM
            </span>

            <h1>
              Muscle <span>Guide</span>
            </h1>

            <p>
              Explore your anatomy. Understand your muscles.
            </p>
          </div>
        </div>

        <div className="wolf-header-status">
          <span className="wolf-status-dot" />
          3D ANATOMY
        </div>
        <a href="/" className="wolf-back-home">
  <i className="fa-solid fa-arrow-left" />
  <span>Back to Home</span>
</a>
      </header>

      {/* SEARCH */}

      <section className="wolf-search-section">
        <div className="wolf-search-box">
          <i className="fa-solid fa-magnifying-glass" />

          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            onFocus={() => setShowResults(true)}
            placeholder="Search muscle name..."
          />

          {search && (
            <button
              className="wolf-search-clear"
              onClick={() => {
                setSearch("");
                setShowResults(false);
              }}
              aria-label="Clear search"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>

        {showResults && search.trim() && (
          <div className="wolf-search-results">
            {filteredMuscles.length > 0 ? (
              filteredMuscles.slice(0, 12).map((muscle) => (
                <button
                  key={muscle.id}
                  className="wolf-search-result"
                  onClick={() => selectMuscle(muscle)}
                >
                  <span className="wolf-result-icon">
                    <i className="fa-solid fa-dumbbell" />
                  </span>

                  <span className="wolf-result-text">
                    <strong>{getMuscleName(muscle)}</strong>
                    <small>
                      {getTextValues(muscle.group).join(", ") ||
                        "Muscle"}
                    </small>
                  </span>

                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </button>
              ))
            ) : (
              <div className="wolf-no-results">
                No matching muscles found.
              </div>
            )}
          </div>
        )}
      </section>

      {/* MAIN CONTENT */}

      <section className="wolf-muscle-workspace">
        {/* 3D VIEWER */}

        <div className="wolf-viewer-card">
          <div className="wolf-viewer-header">
            <div>
              <span className="wolf-section-eyebrow">
                INTERACTIVE MODEL
              </span>

              <h2>Human Anatomy</h2>
            </div>

            <span className="wolf-viewer-hint">
              <i className="fa-solid fa-hand-pointer" />
              Click to select
            </span>
          </div>

          <div className="wolf-canvas-container">
            {dataError ? (
              <div className="wolf-model-message">
                <i className="fa-solid fa-triangle-exclamation" />
                <p>{dataError}</p>
              </div>
            ) : !muscleData ? (
              <div className="wolf-model-message">
                <div className="wolf-loader" />
                <p>Loading anatomy model...</p>
              </div>
            ) : (
              <Canvas
                camera={{
                  position: [0, 0.9, 3.8],
                  fov: 35,
                }}
                dpr={[1, 2]}
                gl={{
                  antialias: true,
                  alpha: true,
                }}
              >
                <color attach="background" args={["#0a1424"]} />

                <ambientLight intensity={1.5} />

                <directionalLight
                  position={[4, 5, 5]}
                  intensity={2}
                />

                <directionalLight
                  position={[-4, 2, -3]}
                  intensity={1.2}
                />

                <Suspense fallback={null}>
                  <AnatomyModel
                    structures={muscles}
                    selectedMuscle={selectedMuscle}
                    onSelect={selectMuscle}
                  />
                </Suspense>

                <OrbitControls
                  target={[0, 0, 0]}
                  enablePan={false}
                  enableZoom
                  minDistance={1.5}
                  maxDistance={7}
                  rotateSpeed={0.7}
                />
              </Canvas>
            )}

            <div className="wolf-viewer-bottom-label">
              <span>
                <i className="fa-solid fa-rotate" />
                Drag to rotate
              </span>

              <span>
                <i className="fa-solid fa-magnifying-glass-plus" />
                Scroll to zoom
              </span>
            </div>
          </div>

          <div className="wolf-viewer-footer">
            <div className="wolf-legend">
              <span className="wolf-legend-dot" />
              Selected muscle
            </div>

            <span className="wolf-model-version">
              HUMAN MUSCLE RIG · V1.2.0
            </span>
          </div>
        </div>

        {/* DETAILS */}

        <aside className="wolf-details-card">
          <MuscleDetails
            muscle={selectedMuscle}
            onClear={() => setSelectedMuscle(null)}
          />
        </aside>
      </section>

      {/* FOOTER */}

      <footer className="wolf-muscle-footer">
        <p>
          Human Muscle Rig © 2026 Robin Neubauer.
          Licensed under CC BY 4.0.
        </p>

        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
        >
          License details
          <i className="fa-solid fa-arrow-up-right-from-square" />
        </a>
      </footer>
    </main>
  );
}