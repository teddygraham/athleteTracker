const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const debugFPS = document.getElementById('fps');
const debugPosX = document.getElementById('posX');
const debugPosY = document.getElementById('posY');
const debugWorldX = document.getElementById('worldX');
const debugWorldY = document.getElementById('worldY');

// Game constants
const WORLD_SIZE = 2048;
const VIEWPORT_WIDTH = 800;
const VIEWPORT_HEIGHT = 600;
const PLAYER_SIZE = 20;
const PLAYER_SPEED = 200; // pixels per second

// Set canvas size
canvas.width = VIEWPORT_WIDTH;
canvas.height = VIEWPORT_HEIGHT;

// Game state
const state = {
    player: {
        x: WORLD_SIZE / 2,
        y: WORLD_SIZE / 2,
        color: '#ff0000'
    },
    camera: {
        x: 0,
        y: 0
    },
    keys: {},
    landmarks: [],
    lastTime: 0,
    frameCount: 0,
    fps: 0,
    fpsTimer: 0
};

// Generate random landmarks
function generateLandmarks() {
    const numLandmarks = Math.floor(Math.random() * 5) + 3; // 3-7 landmarks
    
    for (let i = 0; i < numLandmarks; i++) {
        state.landmarks.push({
            x: Math.random() * WORLD_SIZE,
            y: Math.random() * WORLD_SIZE,
            width: Math.random() * 200 + 100,
            height: Math.random() * 200 + 100,
            color: '#8B4513'
        });
    }
}

// Wrap coordinate to world bounds
function wrap(value, max) {
    return ((value % max) + max) % max;
}

// Input handling
window.addEventListener('keydown', (e) => {
    state.keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (e) => {
    state.keys[e.key.toLowerCase()] = false;
});

// Update game state
function update(deltaTime) {
    // Update player position
    let dx = 0;
    let dy = 0;
    
    if (state.keys['w'] || state.keys['arrowup']) dy -= 1;
    if (state.keys['s'] || state.keys['arrowdown']) dy += 1;
    if (state.keys['a'] || state.keys['arrowleft']) dx -= 1;
    if (state.keys['d'] || state.keys['arrowright']) dx += 1;
    
    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
        const mag = Math.sqrt(dx * dx + dy * dy);
        dx /= mag;
        dy /= mag;
    }
    
    // Apply movement
    state.player.x += dx * PLAYER_SPEED * deltaTime;
    state.player.y += dy * PLAYER_SPEED * deltaTime;
    
    // Wrap player position
    state.player.x = wrap(state.player.x, WORLD_SIZE);
    state.player.y = wrap(state.player.y, WORLD_SIZE);
    
    // Update camera to follow player
    state.camera.x = state.player.x - VIEWPORT_WIDTH / 2;
    state.camera.y = state.player.y - VIEWPORT_HEIGHT / 2;
}

// Render a wrapped object (handles edge cases)
function renderWrapped(drawFunc, x, y, width, height) {
    // Calculate visible bounds
    const camLeft = state.camera.x;
    const camRight = state.camera.x + VIEWPORT_WIDTH;
    const camTop = state.camera.y;
    const camBottom = state.camera.y + VIEWPORT_HEIGHT;
    
    // Check all 9 possible positions (center + 8 wrapped positions)
    for (let wx = -1; wx <= 1; wx++) {
        for (let wy = -1; wy <= 1; wy++) {
            const worldX = x + wx * WORLD_SIZE;
            const worldY = y + wy * WORLD_SIZE;
            
            // Check if this instance is visible
            if (worldX + width >= camLeft && worldX <= camRight &&
                worldY + height >= camTop && worldY <= camBottom) {
                
                const screenX = worldX - state.camera.x;
                const screenY = worldY - state.camera.y;
                drawFunc(screenX, screenY);
            }
        }
    }
}

// Render game
function render() {
    // Clear canvas
    ctx.fillStyle = '#4682B4'; // Water blue
    ctx.fillRect(0, 0, VIEWPORT_WIDTH, VIEWPORT_HEIGHT);
    
    // Render landmarks with wrapping
    state.landmarks.forEach(landmark => {
        renderWrapped((x, y) => {
            ctx.fillStyle = landmark.color;
            ctx.fillRect(x, y, landmark.width, landmark.height);
        }, landmark.x, landmark.y, landmark.width, landmark.height);
    });
    
    // Render player with wrapping
    renderWrapped((x, y) => {
        ctx.fillStyle = state.player.color;
        ctx.fillRect(x - PLAYER_SIZE/2, y - PLAYER_SIZE/2, PLAYER_SIZE, PLAYER_SIZE);
    }, state.player.x, state.player.y, PLAYER_SIZE, PLAYER_SIZE);
    
    // Update debug info
    debugPosX.textContent = Math.floor(state.player.x);
    debugPosY.textContent = Math.floor(state.player.y);
    debugWorldX.textContent = Math.floor(wrap(state.camera.x, WORLD_SIZE));
    debugWorldY.textContent = Math.floor(wrap(state.camera.y, WORLD_SIZE));
}

// Game loop
function gameLoop(currentTime) {
    const deltaTime = (currentTime - state.lastTime) / 1000;
    state.lastTime = currentTime;
    
    // Update FPS counter
    state.frameCount++;
    state.fpsTimer += deltaTime;
    if (state.fpsTimer >= 1.0) {
        state.fps = state.frameCount;
        state.frameCount = 0;
        state.fpsTimer = 0;
        debugFPS.textContent = state.fps;
    }
    
    update(deltaTime);
    render();
    
    requestAnimationFrame(gameLoop);
}

// Initialize game
generateLandmarks();
state.lastTime = performance.now();
requestAnimationFrame(gameLoop);