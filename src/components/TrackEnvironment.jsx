import { useTexture } from '@react-three/drei';
import { useBox } from '@react-three/cannon';

function TrackEnvironment({ track }) {
  const [floorRef] = useBox(() => ({ mass: 0, args: [300, 1, 240], position: [0, -0.5, 0], material: { friction: 0.9 } }));
  const [wallRef] = useBox(() => ({ mass: 0, args: [300, 8, 1], position: [0, 4, -120], type: 'Static' }));
  const [wallRefR] = useBox(() => ({ mass: 0, args: [300, 8, 1], position: [0, 4, 120], type: 'Static' }));
  const [sideL] = useBox(() => ({ mass: 0, args: [1, 8, 240], position: [-150, 4, 0], type: 'Static' }));
  const [sideR] = useBox(() => ({ mass: 0, args: [1, 8, 240], position: [150, 4, 0], type: 'Static' }));
  const trackTexture = useTexture('/textures/asphalt.svg');

  const barriers = Array.from({ length: 12 }, (_, index) => ({
    key: index,
    x: index % 2 === 0 ? -70 : 70,
    z: -80 + index * 14,
  }));

  return (
    <group>
      <mesh ref={floorRef} receiveShadow>
        <boxGeometry args={[300, 1, 240]} />
        <meshStandardMaterial color={track.color} map={trackTexture} />
      </mesh>

      <mesh position={[0, 2, -120]}>
        <boxGeometry args={[300, 4, 1]} />
        <meshStandardMaterial color="#101723" />
      </mesh>
      <mesh position={[0, 2, 120]}>
        <boxGeometry args={[300, 4, 1]} />
        <meshStandardMaterial color="#101723" />
      </mesh>

      <mesh position={[-150, 2, 0]}>
        <boxGeometry args={[1, 4, 240]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[150, 2, 0]}>
        <boxGeometry args={[1, 4, 240]} />
        <meshStandardMaterial color="#111827" />
      </mesh>

      {barriers.map((barrier) => (
        <group key={barrier.key}>
          <mesh position={[barrier.x, 1.2, barrier.z]} castShadow>
            <boxGeometry args={[6, 2.4, 0.8]} />
            <meshStandardMaterial color="#f59e0b" />
          </mesh>
          <mesh position={[barrier.x, 0.4, barrier.z + 1.4]} castShadow>
            <boxGeometry args={[6, 0.4, 0.2]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        </group>
      ))}

      <mesh position={[-30, 1, -40]} castShadow>
        <boxGeometry args={[24, 6, 18]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[40, 1, 50]} castShadow>
        <boxGeometry args={[20, 6, 14]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <circleGeometry args={[26, 24]} />
        <meshStandardMaterial color="#14532d" />
      </mesh>

      <mesh position={[0, 0.1, -90]}>
        <boxGeometry args={[80, 0.2, 4]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
      <mesh position={[0, 0.1, 90]}>
        <boxGeometry args={[80, 0.2, 4]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>

      <mesh position={[-90, 0.15, 0]}>
        <boxGeometry args={[4, 0.2, 180]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
      <mesh position={[90, 0.15, 0]}>
        <boxGeometry args={[4, 0.2, 180]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
    </group>
  );
}

export default TrackEnvironment;
