import { useSphere } from '@react-three/cannon';
import { useEffect } from 'react';
import { useFrame } from '@react-three/fiber';

export function createPhysicsCar({ position = [0, 1.2, 0], mass = 1400, onUpdate }) {
  const [ref, api] = useSphere(() => ({
    mass,
    position,
    args: [1.2],
    material: { friction: 1.3, restitution: 0.05 },
  }));

  useEffect(() => {
    api.angularDamping.set(0.9);
    api.linearDamping.set(0.18);
  }, [api]);

  useFrame((state, delta) => {
    if (onUpdate) {
      api.velocity.get((v) => {
        api.position.get((p) => {
          onUpdate({ position: p, velocity: v, delta });
        });
      });
    }
  });

  return { ref, api };
}

export function useCarControls({ api, stats, input }) {
  const maxSpeed = stats.topSpeed / 3.6;
  const accelForce = 2800 * (stats.acceleration / 4.5);
  const brakeForce = 5200 * (stats.braking / 6.4);

  useFrame(() => {
    const forwardInput = input.forward ? 1 : input.backward ? -0.5 : 0;
    const turnInput = input.left ? 1 : input.right ? -1 : 0;
    const nitroBoost = input.nitro ? 1.5 : 1;
    const driftFactor = input.drift ? 0.72 : 1;

    api.velocity.get((velocity) => {
      const currentSpeed = Math.sqrt(velocity[0] ** 2 + velocity[2] ** 2);
      const targetSpeed = maxSpeed * Math.max(0.08, forwardInput * nitroBoost);
      const force = forwardInput > 0 ? accelForce * forwardInput * nitroBoost : input.backward ? brakeForce * forwardInput : 0;
      api.applyLocalForce([0, 0, -force * driftFactor], [0, 0, 0]);
      api.applyLocalTorque([0, turnInput * 200 * Math.max(0.4, currentSpeed / 10), 0]);
      if (input.drift && forwardInput > 0) {
        api.applyLocalForce([0, 0, 180 * driftFactor], [0, 0, 0]);
      }
      if (currentSpeed > maxSpeed * 1.2) {
        api.applyForce([-velocity[0] * 0.2, 0, -velocity[2] * 0.2], [0, 0, 0]);
      }
    });
  });
}
