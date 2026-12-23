import * as THREE from 'three';

/**
 * ARTISHOK 3D - Sakkizinchi Sayt (Lusion.co Inspired)
 */
class ArtishokApp {
    constructor() {
        this.init();
    }

    async init() {
        this.dom = {
            loader: document.getElementById('loader'),
            loaderBar: document.getElementById('loaderBar'),
            loaderPercent: document.getElementById('loaderPercent'),
            cursor: document.getElementById('cursor'),
            header: document.getElementById('header'),
            burger: document.getElementById('burger'),
            mobileMenu: document.getElementById('mobileMenu'),
            localTime: document.getElementById('localTime'),
            canvas: document.getElementById('webgl-canvas'),
        };

        this.state = {
            loaded: false,
            scrolled: 0,
            mouse: { x: 0, y: 0 },
            targetMouse: { x: 0, y: 0 },
            window: { w: window.innerWidth, h: window.innerHeight }
        };

        this.setupLoader();
        this.setupThree();
        this.setupEventListeners();
        this.setupReveal();
        this.setupTilt();
        this.setupMagnetic();
        this.updateTime();
        this.animate();
    }

    // --- LOADER ---
    setupLoader() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                this.onLoaded();
            }
            this.dom.loaderBar.style.width = `${progress}%`;
            this.dom.loaderPercent.innerText = `${Math.floor(progress)}%`.padStart(3, '0');
        }, 150);
    }

    onLoaded() {
        this.state.loaded = true;
        setTimeout(() => {
            this.dom.loader.classList.add('hidden');
            document.body.classList.remove('is-loading');
        }, 500);
    }

    // --- THREE.JS ---
    setupThree() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, this.state.window.w / this.state.window.h, 0.1, 1000);
        this.camera.position.z = 5;

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.dom.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(this.state.window.w, this.state.window.h);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x1a2ffb, 20); // Blue
        pointLight1.position.set(5, 5, 5);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xc1ff00, 15); // Lime
        pointLight2.position.set(-5, -5, 5);
        this.scene.add(pointLight2);

        const pointLight3 = new THREE.PointLight(0x8832f7, 10); // Violet
        pointLight3.position.set(0, 0, -2);
        this.scene.add(pointLight3);

        // Object: Blob / Sculpture
        const geometry = new THREE.IcosahedronGeometry(2, 64);
        this.material = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.1,
            metalness: 0.8,
            transmission: 0.5,
            thickness: 1,
            clearcoat: 1,
            wireframe: false,
        });

        this.mesh = new THREE.Mesh(geometry, this.material);
        this.scene.add(this.mesh);

        // Background Particles
        const partGeo = new THREE.BufferGeometry();
        const partCount = 1500;
        const posArray = new Float32Array(partCount * 3);
        for(let i=0; i<partCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 15;
        }
        partGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const partMat = new THREE.PointsMaterial({ size: 0.015, color: 0x8832f7 });
        this.particles = new THREE.Points(partGeo, partMat);
        this.scene.add(this.particles);

        this.vertexBackup = geometry.attributes.position.array.slice();
    }

    // --- EVENTS ---
    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.state.window.w = window.innerWidth;
            this.state.window.h = window.innerHeight;
            this.camera.aspect = this.state.window.w / this.state.window.h;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(this.state.window.w, this.state.window.h);
        });

        window.addEventListener('pointermove', (e) => {
            this.state.targetMouse.x = (e.clientX / this.state.window.w) * 2 - 1;
            this.state.targetMouse.y = -(e.clientY / this.state.window.h) * 2 + 1;

            // Cursor movement
            if(this.dom.cursor) {
                this.dom.cursor.style.left = `${e.clientX}px`;
                this.dom.cursor.style.top = `${e.clientY}px`;
            }
        });

        window.addEventListener('scroll', () => {
            this.state.scrolled = window.scrollY;
            this.dom.header.classList.toggle('scrolled', this.state.scrolled > 50);
        });

        // Mobile Menu
        this.dom.burger?.addEventListener('click', () => {
            const isOpen = this.dom.mobileMenu.classList.toggle('open');
            this.dom.burger.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Cursor interactions
        document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
            el.addEventListener('pointerenter', () => {
                this.dom.cursor.classList.add('active');
                const text = el.getAttribute('data-cursor');
                if(text) this.dom.cursor.querySelector('.cursor-text').innerText = text;
            });
            el.addEventListener('pointerleave', () => {
                this.dom.cursor.classList.remove('active');
                this.dom.cursor.querySelector('.cursor-text').innerText = "KO'RISH";
            });
        });

        // Smooth Scroll
        document.querySelectorAll('[data-scroll]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);
                if(target) {
                    this.dom.mobileMenu.classList.remove('open');
                    this.dom.burger?.classList.remove('open');
                    document.body.style.overflow = '';
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Form
        const form = document.getElementById('contactForm');
        form?.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span>YUBORILMOQDA...</span>';
            setTimeout(() => {
                btn.innerHTML = '<span>MUVAFFAQIYATLI YUBORILDI!</span>';
                form.reset();
                setTimeout(() => { btn.innerHTML = originalText; }, 3000);
            }, 1500);
        });

        // Sound toggle
        const soundBtn = document.querySelector('.sound-toggle');
        soundBtn?.addEventListener('click', () => soundBtn.classList.toggle('active'));
    }

    // --- REVEAL ---
    setupReveal() {
        const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    // --- TILT ---
    setupTilt() {
        document.querySelectorAll('.tilt').forEach(card => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const tiltX = (0.5 - y) * 10;
                const tiltY = (x - 0.5) * 10;
                card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    }

    // --- MAGNETIC ---
    setupMagnetic() {
        document.querySelectorAll('.magnet').forEach(el => {
            el.addEventListener('pointermove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - (rect.left + rect.width / 2);
                const y = e.clientY - (rect.top + rect.height / 2);
                el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            el.addEventListener('pointerleave', () => {
                el.style.transform = '';
            });
        });
    }

    // --- UTILS ---
    updateTime() {
        const tick = () => {
            const now = new Date();
            const time = now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Tashkent', hour12: false });
            if(this.dom.localTime) this.dom.localTime.innerText = `${time} TAS`;
        };
        setInterval(tick, 1000);
        tick();
    }

    // --- ANIMATION LOOP ---
    animate() {
        requestAnimationFrame(() => this.animate());

        // Mouse Lerp
        this.state.mouse.x += (this.state.targetMouse.x - this.state.mouse.x) * 0.05;
        this.state.mouse.y += (this.state.targetMouse.y - this.state.mouse.y) * 0.05;

        // Update Mesh (Blob effect)
        if (this.mesh) {
            const time = performance.now() * 0.001;
            const position = this.mesh.geometry.attributes.position;
            for (let i = 0; i < position.count; i++) {
                const px = this.vertexBackup[i * 3];
                const py = this.vertexBackup[i * 3 + 1];
                const pz = this.vertexBackup[i * 3 + 2];

                const noise = Math.sin(px * 1.5 + time) * Math.cos(py * 1.5 + time) * Math.sin(pz * 1.5 + time);
                const distortion = noise * 0.15;

                position.setXYZ(i, px + distortion, py + distortion, pz + distortion);
            }
            position.needsUpdate = true;

            // Rotation
            this.mesh.rotation.y += 0.002;
            this.mesh.rotation.x = this.state.mouse.y * 0.2;
            this.mesh.rotation.y += this.state.mouse.x * 0.2;

            // Scroll Parallax
            const scrollFactor = this.state.scrolled * 0.005;
            this.mesh.position.y = -scrollFactor;
            this.mesh.scale.setScalar(1 - Math.min(scrollFactor * 0.2, 0.5));
        }

        // Update Particles
        if(this.particles) {
            this.particles.rotation.y += 0.0005;
            this.particles.position.y = this.state.scrolled * 0.001;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Start App
window.addEventListener('DOMContentLoaded', () => {
    new ArtishokApp();
});
