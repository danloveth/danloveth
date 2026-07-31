function Vehicle({ bodyRef, color, position = [0, 0, 0] }) {
  return (
    <group ref={bodyRef} position={position} castShadow>
      <mesh castShadow>
        <boxGeometry args={[2.4, 0.7, 4.2]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.55, 0.8]} castShadow>
        <boxGeometry args={[1.4, 0.25, 1.1]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0, 0.34, -0.2]} castShadow>
        <boxGeometry args={[1.8, 0.4, 1.1]} />
        <meshStandardMaterial color="#f8fafc" emissive="#1e3a8a" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[-1.05, -0.2, 1.45]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.3, 16]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[1.05, -0.2, 1.45]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.3, 16]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[-1.05, -0.2, -1.45]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.3, 16]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[1.05, -0.2, -1.45]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.3, 16]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[0, 0.15, -1.7]} castShadow>
        <boxGeometry args={[0.9, 0.2, 0.4]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

export default Vehicle;
