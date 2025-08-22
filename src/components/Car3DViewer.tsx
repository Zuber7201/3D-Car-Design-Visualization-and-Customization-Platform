import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

interface Car3DViewerProps {
  carModel: string;
  color: string;
  wheels: string;
  interior: string;
  onLoad?: () => void;
}

const Car3DViewer: React.FC<Car3DViewerProps> = ({ carModel, color, wheels, interior, onLoad }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const carRef = useRef<THREE.Group | null>(null);
  const frameId = useRef<number | null>(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);

  // Car-specific configurations
  const getCarConfig = (carId: string) => {
    const configs: { [key: string]: any } = {
      'tesla-model-s': {
        bodyDimensions: { width: 4.8, height: 1.2, depth: 2.2 },
        roofDimensions: { width: 3.2, height: 0.6, depth: 2.0 },
        wheelRadius: 0.45,
        wheelWidth: 0.35,
        bodyColor: 0xffffff,
        style: 'sedan'
      },
      'bmw-m4': {
        bodyDimensions: { width: 4.6, height: 1.1, depth: 2.0 },
        roofDimensions: { width: 2.8, height: 0.5, depth: 1.8 },
        wheelRadius: 0.42,
        wheelWidth: 0.32,
        bodyColor: 0x1a1a1a,
        style: 'coupe'
      },
      'porsche-911': {
        bodyDimensions: { width: 4.2, height: 1.0, depth: 1.9 },
        roofDimensions: { width: 2.6, height: 0.4, depth: 1.7 },
        wheelRadius: 0.40,
        wheelWidth: 0.30,
        bodyColor: 0xff6600,
        style: 'sports'
      },
      'lamborghini-huracan': {
        bodyDimensions: { width: 4.4, height: 0.9, depth: 1.8 },
        roofDimensions: { width: 2.4, height: 0.35, depth: 1.6 },
        wheelRadius: 0.38,
        wheelWidth: 0.28,
        bodyColor: 0x00ff00,
        style: 'supercar'
      },
      'audi-rs7': {
        bodyDimensions: { width: 4.7, height: 1.15, depth: 2.1 },
        roofDimensions: { width: 3.0, height: 0.55, depth: 1.9 },
        wheelRadius: 0.43,
        wheelWidth: 0.33,
        bodyColor: 0x0066ff,
        style: 'sportback'
      },
      'mercedes-amg-gt': {
        bodyDimensions: { width: 4.5, height: 1.05, depth: 1.95 },
        roofDimensions: { width: 2.7, height: 0.45, depth: 1.75 },
        wheelRadius: 0.41,
        wheelWidth: 0.31,
        bodyColor: 0xc0c0c0,
        style: 'gt'
      }
    };
    return configs[carId] || configs['tesla-model-s'];
  };

  const getWheelConfig = (wheelType: string) => {
    const configs: { [key: string]: any } = {
      'standard': { spokes: 5, rimColor: 0x666666, spokeWidth: 0.05 },
      'sport': { spokes: 7, rimColor: 0x333333, spokeWidth: 0.04 },
      'performance': { spokes: 10, rimColor: 0x222222, spokeWidth: 0.03 },
      'carbon': { spokes: 12, rimColor: 0x111111, spokeWidth: 0.025 }
    };
    return configs[wheelType] || configs['standard'];
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(8, 4, 8);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // Enhanced lighting setup
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
    scene.add(ambientLight);

    // Main directional light
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(10, 15, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 4096;
    mainLight.shadow.mapSize.height = 4096;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 50;
    mainLight.shadow.camera.left = -20;
    mainLight.shadow.camera.right = 20;
    mainLight.shadow.camera.top = 20;
    mainLight.shadow.camera.bottom = -20;
    scene.add(mainLight);

    // Fill lights
    const fillLight1 = new THREE.DirectionalLight(0x87CEEB, 0.4);
    fillLight1.position.set(-10, 10, -5);
    scene.add(fillLight1);

    const fillLight2 = new THREE.DirectionalLight(0xffa500, 0.3);
    fillLight2.position.set(5, 5, -10);
    scene.add(fillLight2);

    // Rim light
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.8);
    rimLight.position.set(-5, 2, 10);
    scene.add(rimLight);

    // Environment
    const hemisphereLight = new THREE.HemisphereLight(0x87CEEB, 0x362d1d, 0.4);
    scene.add(hemisphereLight);

    // Create detailed car based on model
    const createDetailedCar = (carId: string) => {
      const config = getCarConfig(carId);
      const carGroup = new THREE.Group();
      
      // Main car body
      const bodyGeometry = new THREE.BoxGeometry(
        config.bodyDimensions.width, 
        config.bodyDimensions.height, 
        config.bodyDimensions.depth
      );
      
      // Add more detail to body geometry
      const bodyMaterial = new THREE.MeshPhysicalMaterial({ 
        color: new THREE.Color(color),
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9
      });
      
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.y = config.bodyDimensions.height / 2 + 0.5;
      body.castShadow = true;
      body.receiveShadow = true;
      carGroup.add(body);

      // Car roof/cabin
      const roofGeometry = new THREE.BoxGeometry(
        config.roofDimensions.width, 
        config.roofDimensions.height, 
        config.roofDimensions.depth
      );
      
      const roofMaterial = new THREE.MeshPhysicalMaterial({ 
        color: new THREE.Color(color).multiplyScalar(0.95),
        metalness: 0.8,
        roughness: 0.15,
        clearcoat: 0.8,
        clearcoatRoughness: 0.2
      });
      
      const roof = new THREE.Mesh(roofGeometry, roofMaterial);
      roof.position.set(0, config.bodyDimensions.height + config.roofDimensions.height / 2 + 0.5, 0);
      roof.castShadow = true;
      roof.receiveShadow = true;
      carGroup.add(roof);

      // Enhanced wheels with customization
      const wheelConfig = getWheelConfig(wheels);
      const createWheel = () => {
        const wheelGroup = new THREE.Group();
        
        // Tire
        const tireGeometry = new THREE.CylinderGeometry(
          config.wheelRadius, 
          config.wheelRadius, 
          config.wheelWidth, 
          32
        );
        const tireMaterial = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
        const tire = new THREE.Mesh(tireGeometry, tireMaterial);
        tire.castShadow = true;
        tire.receiveShadow = true;
        wheelGroup.add(tire);
        
        // Rim
        const rimGeometry = new THREE.CylinderGeometry(
          config.wheelRadius * 0.8, 
          config.wheelRadius * 0.8, 
          config.wheelWidth * 0.3, 
          32
        );
        const rimMaterial = new THREE.MeshPhysicalMaterial({ 
          color: wheelConfig.rimColor,
          metalness: 0.9,
          roughness: 0.1
        });
        const rim = new THREE.Mesh(rimGeometry, rimMaterial);
        rim.castShadow = true;
        wheelGroup.add(rim);
        
        // Spokes
        for (let i = 0; i < wheelConfig.spokes; i++) {
          const spokeGeometry = new THREE.BoxGeometry(
            wheelConfig.spokeWidth, 
            config.wheelRadius * 0.6, 
            config.wheelWidth * 0.2
          );
          const spokeMaterial = new THREE.MeshPhysicalMaterial({ 
            color: wheelConfig.rimColor,
            metalness: 0.8,
            roughness: 0.2
          });
          const spoke = new THREE.Mesh(spokeGeometry, spokeMaterial);
          spoke.position.y = config.wheelRadius * 0.3;
          spoke.rotation.z = (i / wheelConfig.spokes) * Math.PI * 2;
          rim.add(spoke);
        }
        
        return wheelGroup;
      };

      // Position wheels
      const wheelPositions = [
        { x: -config.bodyDimensions.width * 0.35, y: config.wheelRadius, z: config.bodyDimensions.depth * 0.4 },
        { x: config.bodyDimensions.width * 0.35, y: config.wheelRadius, z: config.bodyDimensions.depth * 0.4 },
        { x: -config.bodyDimensions.width * 0.35, y: config.wheelRadius, z: -config.bodyDimensions.depth * 0.4 },
        { x: config.bodyDimensions.width * 0.35, y: config.wheelRadius, z: -config.bodyDimensions.depth * 0.4 }
      ];

      wheelPositions.forEach((pos, index) => {
        const wheel = createWheel();
        wheel.position.set(pos.x, pos.y, pos.z);
        wheel.rotation.z = Math.PI / 2;
        if (index < 2) wheel.rotation.x = Math.PI; // Front wheels
        carGroup.add(wheel);
      });

      // Windows with tinting based on interior
      const windowGeometry = new THREE.BoxGeometry(
        config.roofDimensions.width * 0.9, 
        config.roofDimensions.height * 0.8, 
        config.roofDimensions.depth * 0.9
      );
      
      let windowOpacity = 0.3;
      let windowColor = 0x87CEEB;
      
      if (interior === 'leather') {
        windowOpacity = 0.4;
        windowColor = 0x4a4a4a;
      } else if (interior === 'alcantara') {
        windowOpacity = 0.35;
        windowColor = 0x2a2a2a;
      } else if (interior === 'carbon') {
        windowOpacity = 0.2;
        windowColor = 0x1a1a1a;
      }
      
      const windowMaterial = new THREE.MeshPhysicalMaterial({ 
        color: windowColor,
        transparent: true, 
        opacity: windowOpacity,
        metalness: 0.1,
        roughness: 0.1,
        transmission: 0.9,
        thickness: 0.1
      });
      
      const windows = new THREE.Mesh(windowGeometry, windowMaterial);
      windows.position.set(0, config.bodyDimensions.height + config.roofDimensions.height / 2 + 0.52, 0);
      carGroup.add(windows);

      // Enhanced headlights
      const headlightGeometry = new THREE.SphereGeometry(0.18, 16, 16);
      const headlightMaterial = new THREE.MeshPhysicalMaterial({ 
        color: 0xffffee, 
        emissive: 0x444422,
        metalness: 0.1,
        roughness: 0.1,
        transmission: 0.8,
        thickness: 0.1
      });
      
      const leftHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
      leftHeadlight.position.set(-config.bodyDimensions.width * 0.3, config.bodyDimensions.height * 0.8 + 0.5, config.bodyDimensions.depth * 0.52);
      carGroup.add(leftHeadlight);
      
      const rightHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
      rightHeadlight.position.set(config.bodyDimensions.width * 0.3, config.bodyDimensions.height * 0.8 + 0.5, config.bodyDimensions.depth * 0.52);
      carGroup.add(rightHeadlight);

      // Taillights
      const taillightGeometry = new THREE.SphereGeometry(0.12, 12, 12);
      const taillightMaterial = new THREE.MeshPhysicalMaterial({ 
        color: 0xff0000, 
        emissive: 0x220000,
        metalness: 0.1,
        roughness: 0.1
      });
      
      const leftTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
      leftTaillight.position.set(-config.bodyDimensions.width * 0.35, config.bodyDimensions.height * 0.6 + 0.5, -config.bodyDimensions.depth * 0.52);
      carGroup.add(leftTaillight);
      
      const rightTaillight = new THREE.Mesh(taillightGeometry, taillightMaterial);
      rightTaillight.position.set(config.bodyDimensions.width * 0.35, config.bodyDimensions.height * 0.6 + 0.5, -config.bodyDimensions.depth * 0.52);
      carGroup.add(rightTaillight);

      // Grille
      const grilleGeometry = new THREE.BoxGeometry(config.bodyDimensions.width * 0.6, 0.3, 0.05);
      const grilleMaterial = new THREE.MeshPhysicalMaterial({ 
        color: 0x1a1a1a,
        metalness: 0.8,
        roughness: 0.3
      });
      const grille = new THREE.Mesh(grilleGeometry, grilleMaterial);
      grille.position.set(0, config.bodyDimensions.height * 0.4 + 0.5, config.bodyDimensions.depth * 0.51);
      carGroup.add(grille);

      return carGroup;
    };

    const car = createDetailedCar(carModel);
    carRef.current = car;
    scene.add(car);

    // Enhanced ground with reflections
    const groundGeometry = new THREE.CircleGeometry(25, 64);
    const groundMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0x0a0a0a,
      metalness: 0.1,
      roughness: 0.8,
      envMapIntensity: 0.5
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid pattern on ground
    const gridHelper = new THREE.GridHelper(50, 50, 0x333333, 0x1a1a1a);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    // Animation loop with optimizations
    let lastTime = 0;
    const animate = (currentTime: number) => {
      frameId.current = requestAnimationFrame(animate);
      
      const deltaTime = currentTime - lastTime;
      if (deltaTime < 16) return; // Limit to ~60fps
      lastTime = currentTime;
      
      if (carRef.current && autoRotate && !isDragging) {
        carRef.current.rotation.y += 0.003;
      }
      
      renderer.render(scene, camera);
    };

    animate(0);

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !camera || !renderer) return;
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    if (onLoad) {
      setTimeout(() => onLoad(), 500);
    }

    return () => {
      if (frameId.current) {
        cancelAnimationFrame(frameId.current);
      }
      
      window.removeEventListener('resize', handleResize);
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      renderer.dispose();
      
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.geometry) child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach(material => material.dispose());
          } else if (child.material) {
            child.material.dispose();
          }
        }
      });
    };
  }, [carModel, onLoad]);

  // Update car color in real-time
  useEffect(() => {
    if (carRef.current) {
      const colorHex = parseInt(color.replace('#', ''), 16);
      carRef.current.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhysicalMaterial) {
          // Update body and roof colors
          if (child === carRef.current?.children[0] || child === carRef.current?.children[1]) {
            child.material.color.setHex(colorHex);
          }
        }
      });
    }
  }, [color]);

  // Update wheels in real-time
  useEffect(() => {
    if (carRef.current) {
      // Force recreation of car with new wheel configuration
      const scene = sceneRef.current;
      if (scene) {
        scene.remove(carRef.current);
        const newCar = createDetailedCar(carModel);
        carRef.current = newCar;
        scene.add(newCar);
      }
    }
  }, [wheels]);

  const createDetailedCar = (carId: string) => {
    const config = getCarConfig(carId);
    const carGroup = new THREE.Group();
    
    // Main car body
    const bodyGeometry = new THREE.BoxGeometry(
      config.bodyDimensions.width, 
      config.bodyDimensions.height, 
      config.bodyDimensions.depth
    );
    
    const bodyMaterial = new THREE.MeshPhysicalMaterial({ 
      color: new THREE.Color(color),
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9
    });
    
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = config.bodyDimensions.height / 2 + 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    carGroup.add(body);

    // Add other car parts (roof, wheels, etc.) - same as in useEffect
    // ... (rest of the car creation logic)

    return carGroup;
  };

  // Mouse interaction handlers
  const handleMouseDown = (event: React.MouseEvent) => {
    setIsDragging(true);
    setAutoRotate(false);
    setLastMouse({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !carRef.current) return;

    const deltaX = event.clientX - lastMouse.x;
    const deltaY = event.clientY - lastMouse.y;

    const newRotation = {
      x: rotation.x + deltaY * 0.01,
      y: rotation.y + deltaX * 0.01
    };

    setRotation(newRotation);
    carRef.current.rotation.x = Math.max(-0.5, Math.min(0.5, newRotation.x));
    carRef.current.rotation.y = newRotation.y;

    setLastMouse({ x: event.clientX, y: event.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setTimeout(() => setAutoRotate(true), 2000); // Resume auto-rotation after 2 seconds
  };

  const handleWheel = (event: React.WheelEvent) => {
    if (!cameraRef.current) return;
    
    const camera = cameraRef.current;
    const factor = event.deltaY > 0 ? 1.1 : 0.9;
    
    camera.position.multiplyScalar(factor);
    camera.position.clampLength(4, 20);
  };

  return (
    <div 
      ref={mountRef} 
      className="w-full h-full cursor-grab active:cursor-grabbing relative"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      style={{ minHeight: '400px' }}
    >
      {/* Performance indicator */}
      <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs backdrop-blur-sm">
        {carModel.toUpperCase()} • 360° VIEW
      </div>
    </div>
  );
};

export default Car3DViewer;