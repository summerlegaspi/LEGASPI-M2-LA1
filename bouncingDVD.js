class BouncingDVD {
    constructor() {
        this.container = document.getElementById('container');
        this.bounceCountElement = document.getElementById('bounceCount');
        
        this.scene = new THREE.Scene();
        this.camera = new THREE.OrthographicCamera(-400, 400, 400, -400, 0.1, 1000);
        this.camera.position.z = 5;
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(800, 800);
        this.container.appendChild(this.renderer.domElement);
        
        this.objectSize = 100;
        this.object = null;
        this.velocity = { x: 3, y: 2 };
        this.bounceCount = 0;
        this.maxBounces = 7;
        
        this.colors = [
            0xff0000, 
            0x00ff00, 
            0x0000ff, 
            0xffff00,
            0xff00ff, 
            0x00ffff, 
            0xffa500, 
            0x800080  
        ];
        
        this.currentColorIndex = 0;
        this.init();
        this.animate();
    }
    
    init() {
        const geometry = new THREE.PlaneGeometry(this.objectSize, this.objectSize);
        const material = new THREE.MeshBasicMaterial({ 
            color: this.colors[this.currentColorIndex],
            side: THREE.DoubleSide
        });
        
        this.object = new THREE.Mesh(geometry, material);
        this.object.position.set(0, 0, 0);
        this.scene.add(this.object);
    }
    
    update() {
        this.object.position.x += this.velocity.x;
        this.object.position.y += this.velocity.y;
  
        const halfWidth = this.objectSize / 2;
        const halfHeight = this.objectSize / 2;
        const leftBound = -400 + halfWidth;
        const rightBound = 400 - halfWidth;
        const topBound = 400 - halfHeight;
        const bottomBound = -400 + halfHeight;
        
        let bounced = false;
        
        if (this.object.position.x >= rightBound) {
            this.object.position.x = rightBound;
            this.velocity.x = -Math.abs(this.velocity.x);
            bounced = true;
        }
        else if (this.object.position.x <= leftBound) {
            this.object.position.x = leftBound;
            this.velocity.x = Math.abs(this.velocity.x);
            bounced = true;
        }
        
        if (this.object.position.y >= topBound) {
            this.object.position.y = topBound;
            this.velocity.y = -Math.abs(this.velocity.y);
            bounced = true;
        }
        else if (this.object.position.y <= bottomBound) {
            this.object.position.y = bottomBound;
            this.velocity.y = Math.abs(this.velocity.y);
            bounced = true;
        }
        
        if (bounced) {
            this.handleBounce();
        }
    }
    
    handleBounce() {
        this.bounceCount++;
        this.bounceCountElement.textContent = this.bounceCount;
        
        this.currentColorIndex = (this.currentColorIndex + 1) % this.colors.length;
        this.object.material.color.setHex(this.colors[this.currentColorIndex]);

        const shrinkFactor = 0.8;
        this.objectSize *= shrinkFactor;
        
        this.object.geometry.dispose();
        this.object.geometry = new THREE.PlaneGeometry(this.objectSize, this.objectSize);
        
        if (this.bounceCount >= this.maxBounces || this.objectSize < 5) {
            this.object.visible = false;
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        if (this.object && this.object.visible) {
            this.update();
        }
        
        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new BouncingDVD();
});