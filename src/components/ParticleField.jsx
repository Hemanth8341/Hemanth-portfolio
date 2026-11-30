import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Animated particles that form a constellation network
function Particles({ count = 180, mouse }) {
    const mesh = useRef();
    const light = useRef();
    const { viewport } = useThree();

    // Generate random particle positions and velocities
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 10;
            const vx = (Math.random() - 0.5) * 0.005;
            const vy = (Math.random() - 0.5) * 0.005;
            const vz = (Math.random() - 0.5) * 0.002;
            temp.push({ x, y, z, vx, vy, vz });
        }
        return temp;
    }, [count]);

    // Create the buffer geometry with positions and colors
    const [positions, colors, sizes] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        const siz = new Float32Array(count);
        const color = new THREE.Color();

        for (let i = 0; i < count; i++) {
            pos[i * 3] = particles[i].x;
            pos[i * 3 + 1] = particles[i].y;
            pos[i * 3 + 2] = particles[i].z;

            // Red-tinted colors with variation
            const intensity = 0.3 + Math.random() * 0.7;
            color.setHSL(0.97 + Math.random() * 0.04, 0.8, intensity * 0.4);
            col[i * 3] = color.r;
            col[i * 3 + 1] = color.g;
            col[i * 3 + 2] = color.b;

            siz[i] = 2 + Math.random() * 4;
        }
        return [pos, col, siz];
    }, [count, particles]);

    // Line connections between nearby particles
    const lineGeometry = useRef();
    const linePositions = useMemo(() => new Float32Array(count * count * 6), [count]);
    const lineColors = useMemo(() => new Float32Array(count * count * 6), [count]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        const positionAttr = mesh.current.geometry.attributes.position;
        const posArray = positionAttr.array;

        // Mouse influence
        const mouseX = (mouse.current[0] / window.innerWidth) * 2 - 1;
        const mouseY = -(mouse.current[1] / window.innerHeight) * 2 + 1;

        // Update particle positions
        for (let i = 0; i < count; i++) {
            const p = particles[i];
            
            // Add gentle drift and mouse attraction
            const dx = mouseX * viewport.width * 0.5 - posArray[i * 3];
            const dy = mouseY * viewport.height * 0.5 - posArray[i * 3 + 1];
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            const attraction = dist < 5 ? 0.0005 : 0;
            
            posArray[i * 3] += p.vx + dx * attraction + Math.sin(time * 0.3 + i) * 0.002;
            posArray[i * 3 + 1] += p.vy + dy * attraction + Math.cos(time * 0.2 + i) * 0.002;
            posArray[i * 3 + 2] += p.vz + Math.sin(time * 0.1 + i * 0.5) * 0.001;

            // Boundary wrapping
            if (posArray[i * 3] > 12) posArray[i * 3] = -12;
            if (posArray[i * 3] < -12) posArray[i * 3] = 12;
            if (posArray[i * 3 + 1] > 12) posArray[i * 3 + 1] = -12;
            if (posArray[i * 3 + 1] < -12) posArray[i * 3 + 1] = 12;
            if (posArray[i * 3 + 2] > 6) posArray[i * 3 + 2] = -6;
            if (posArray[i * 3 + 2] < -6) posArray[i * 3 + 2] = 6;
        }
        positionAttr.needsUpdate = true;

        // Build connection lines between nearby particles
        let lineIdx = 0;
        const maxDistance = 3.5;
        
        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const dx = posArray[i * 3] - posArray[j * 3];
                const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
                const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
                const d = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (d < maxDistance) {
                    const alpha = 1 - d / maxDistance;

                    linePositions[lineIdx * 6] = posArray[i * 3];
                    linePositions[lineIdx * 6 + 1] = posArray[i * 3 + 1];
                    linePositions[lineIdx * 6 + 2] = posArray[i * 3 + 2];
                    linePositions[lineIdx * 6 + 3] = posArray[j * 3];
                    linePositions[lineIdx * 6 + 4] = posArray[j * 3 + 1];
                    linePositions[lineIdx * 6 + 5] = posArray[j * 3 + 2];

                    // Red-tinted lines
                    lineColors[lineIdx * 6] = 1 * alpha;
                    lineColors[lineIdx * 6 + 1] = 0 * alpha;
                    lineColors[lineIdx * 6 + 2] = 0.24 * alpha;
                    lineColors[lineIdx * 6 + 3] = 1 * alpha;
                    lineColors[lineIdx * 6 + 4] = 0 * alpha;
                    lineColors[lineIdx * 6 + 5] = 0.24 * alpha;

                    lineIdx++;
                }
            }
        }

        if (lineGeometry.current) {
            lineGeometry.current.setDrawRange(0, lineIdx * 2);
            lineGeometry.current.attributes.position.needsUpdate = true;
            lineGeometry.current.attributes.color.needsUpdate = true;
        }

        // Rotate the entire scene subtly
        if (mesh.current) {
            mesh.current.rotation.y = time * 0.02;
            mesh.current.rotation.x = Math.sin(time * 0.01) * 0.05;
        }
    });

    return (
        <group>
            {/* Particle points */}
            <points ref={mesh}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={count}
                        array={positions}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        count={count}
                        array={colors}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-size"
                        count={count}
                        array={sizes}
                        itemSize={1}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.08}
                    vertexColors
                    transparent
                    opacity={0.8}
                    sizeAttenuation
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>

            {/* Connection lines */}
            <lineSegments>
                <bufferGeometry ref={lineGeometry}>
                    <bufferAttribute
                        attach="attributes-position"
                        count={linePositions.length / 3}
                        array={linePositions}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        count={lineColors.length / 3}
                        array={lineColors}
                        itemSize={3}
                    />
                </bufferGeometry>
                <lineBasicMaterial
                    vertexColors
                    transparent
                    opacity={0.15}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </lineSegments>

            {/* Ambient red glow */}
            <pointLight ref={light} color="#ff003c" intensity={1.5} distance={20} />
        </group>
    );
}

// Main exported component
const ParticleField = () => {
    const mouse = useRef([0, 0]);

    useEffect(() => {
        mouse.current = [window.innerWidth / 2, window.innerHeight / 2];
        const handleMouseMove = (e) => {
            mouse.current = [e.clientX, e.clientY];
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 100 }}
                dpr={[1, 1.5]}
                gl={{ 
                    antialias: false, 
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
                style={{ background: 'transparent' }}
            >
                <color attach="background" args={['#050508']} />
                <fog attach="fog" args={['#050508', 8, 20]} />
                <ambientLight intensity={0.1} />
                <Particles mouse={mouse} />
            </Canvas>
        </div>
    );
};

export default ParticleField;

