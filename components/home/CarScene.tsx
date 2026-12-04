"use client";

import {
  ContactShadows,
  Environment,
  PresentationControls,
  useEnvironment,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { VehicleLoading } from "@/components/LoadingIndicator";
import { publicAssetPath } from "@/components/publicAssetPath";
import site from "@/data/site.json";

if (typeof window !== "undefined") {
  const previousThreeLogger = THREE.getConsoleFunction();

  THREE.setConsoleFunction((type, message, ...params) => {
    // React Three Fiber v9 creates a Clock internally. Remove this filter after upgrading to v10.
    if (
      type === "warn" &&
      message === "THREE.Clock: This module has been deprecated. Please use THREE.Timer instead."
    ) {
      return;
    }

    if (previousThreeLogger) {
      previousThreeLogger(type, message, ...params);
    } else {
      console[type](message, ...params);
    }
  });
}

const vehicleModelPath = publicAssetPath("/models/vehicle.glb");

type CarSceneProps = {
  targetRotation: number;
  visible: boolean;
};

class VehiclePreviewBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <p role="status" className="vehicle-stage__status">
          {site.vehicleUnavailable}
        </p>
      );
    }

    return this.props.children;
  }
}

function SceneReady({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

function CarModel({ targetRotation }: { targetRotation: number }) {
  const { scene } = useGLTF(vehicleModelPath);
  const groupRef = useRef<THREE.Group>(null);

  const model = useMemo(() => {
    // useGLTF caches the source scene, so each preview needs its own copy.
    const car = scene.clone(true);

    car.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    const bounds = new THREE.Box3().setFromObject(car);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());

    car.position.copy(center).negate();

    const longestSide = Math.max(size.x, size.y, size.z);
    const centeredModel = new THREE.Group();
    if (longestSide > 0) centeredModel.scale.setScalar(5.8 / longestSide);
    centeredModel.add(car);

    return centeredModel;
  }, [scene]);

  useFrame((_, deltaSeconds) => {
    const group = groupRef.current;
    if (!group) return;

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      targetRotation,
      4.5,
      deltaSeconds,
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.95, 0]}>
      <primitive object={model} />
    </group>
  );
}

function CarCanvas({
  targetRotation,
  visible,
  onReady,
}: CarSceneProps & { onReady: () => void }) {
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [5.4, 2.1, 8],
        fov: 30,
      }}
      gl={{
        antialias: true,
        alpha: true,
      }}
      style={{
        width: "100%",
        height: "100%",
        background: "transparent",
      }}
    >
      <Suspense fallback={null}>
        <ambientLight color="#f4eafb" intensity={1.35} />

        <directionalLight
          castShadow
          position={[6, 8, 6]}
          color="#fffaff"
          intensity={2}
        />

        <spotLight
          position={[-6, 5, 4]}
          color="#dfc5ed"
          intensity={1.35}
          angle={0.48}
          penumbra={1}
        />

        <PresentationControls
          global
          cursor
          snap={false}
          speed={1}
          zoom={1}
          polar={[-0.06, 0.06]}
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          <CarModel targetRotation={targetRotation} />
        </PresentationControls>

        <ContactShadows
          position={[0, -1.42, 0]}
          color="#49315a"
          opacity={0.2}
          scale={7.5}
          blur={3}
          far={4}
        />

        <Environment preset="studio" />
        <SceneReady onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

function VehiclePreview(props: CarSceneProps) {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <>
      {!ready && <VehicleLoading />}
      <CarCanvas {...props} onReady={onReady} />
    </>
  );
}

export default function CarScene(props: CarSceneProps) {
  return (
    <VehiclePreviewBoundary>
      <VehiclePreview {...props} />
    </VehiclePreviewBoundary>
  );
}

useGLTF.preload(vehicleModelPath);
useEnvironment.preload({ preset: "studio" });
