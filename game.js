// ============================================
// ANIME MOBA GAME - Cờ Liên Quân Style
// ============================================

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = canvas.width;
    this.height = canvas.height;
    
    this.gameState = 'playing';
    this.time = 0;
    this.lastTime = Date.now();
    this.selectedCharacter = null;
    
    this.initGame();
    this.setupEventListeners();
    this.startGameLoop();
  }

  initGame() {
    this.teams = {
      team1: [],
      team2: []
    };

    this.map = {
      width: this.width,
      height: this.height,
      centerX: this.width / 2,
      centerY: this.height / 2
    };

    this.createCharacters();
    this.lanes = this.createLanes();
    this.minions = [];
    this.particles = [];
    this.minionSpawnTimer = 0;
  }

  createCharacters() {
    const team1Positions = [
      { x: 150, y: this.height / 2 - 120 },
      { x: 150, y: this.height / 2 },
      { x: 150, y: this.height / 2 + 120 }
    ];

    const animeCharacters = [
      { name: 'Naruto', color: '#FF8C00', skill: 'shadowClone' },
      { name: 'Sasuke', color: '#1A1A2E', skill: 'chidori' },
      { name: 'Sakura', color: '#FF69B4', skill: 'healingTouch' }
    ];

    team1Positions.forEach((pos, i) => {
      const char = animeCharacters[i];
      const c = new Character(
        pos.x, pos.y, 1, char.name, char.color, char.skill
      );
      this.teams.team1.push(c);
    });

    const team2Positions = [
      { x: this.width - 150, y: this.height / 2 - 120 },
      { x: this.width - 150, y: this.height / 2 },
      { x: this.width - 150, y: this.height / 2 + 120 }
    ];

    team2Positions.forEach((pos, i) => {
      const char = animeCharacters[i];
      const c = new Character(
        pos.x, pos.y, 2, char.name, char.color, char.skill
      );
      this.teams.team2.push(c);
    });

    this.selectedCharacter = this.teams.team1[0];
  }

  createLanes() {
    return [
      { 
        name: 'Top Lane', 
        startX: 80, startY: 80, 
        endX: this.width - 80, endY: 80,
        minions: []
      },
      { 
        name: 'Mid Lane', 
        startX: 80, startY: this.height / 2, 
        endX: this.width - 80, endY: this.height / 2,
        minions: []
      },
      { 
        name: 'Bot Lane', 
        startX: 80, startY: this.height - 80, 
        endX: this.width - 80, endY: this.height - 80,
        minions: []
      }
    ];
  }

  setupEventListeners() {
    this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
  }

  handleCanvasClick(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (this.selectedCharacter && !this.selectedCharacter.isDead()) {
      this.selectedCharacter.moveTo(x, y);
    }
  }

  handleKeyPress(e) {
    switch(e.key.toLowerCase()) {
      case 'q':
        if (this.selectedCharacter && !this.selectedCharacter.isDead()) {
          const enemies = this.teams.team2.filter(c => !c.isDead());
          if (enemies.length > 0) {
            const closest = this.findClosest(this.selectedCharacter, enemies);
            this.selectedCharacter.useSkill(closest);
            this.createSkillEffect(this.selectedCharacter, closest);
          }
        }
        break;
      case 'e':
        if (this.selectedCharacter) {
          this.selectedCharacter.switchSkill();
        }
        break;
      case ' ':
        e.preventDefault();
        if (this.selectedCharacter && !this.selectedCharacter.isDead()) {
          const enemies = this.teams.team2.filter(c => !c.isDead());
          if (enemies.length > 0) {
            const closest = this.findClosest(this.selectedCharacter, enemies);
            this.selectedCharacter.attack(closest);
            this.createAttackEffect(this.selectedCharacter, closest);
          }
        }
        break;
      case '1':
      case '2':
      case '3':
        const index = parseInt(e.key) - 1;
        if (this.teams.team1[index] && !this.teams.team1[index].isDead()) {
          this.selectedCharacter = this.teams.team1[index];
        }
        break;
    }
  }

  findClosest(source, targets) {
    let closest = targets[0];
    let minDist = Infinity;

    targets.forEach(target => {
      const dist = this.distance(source, target);
      if (dist < minDist) {
        minDist = dist;
        closest = target;
      }
    });

    return closest;
  }

  distance(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  spawnMinions() {
    this.minionSpawnTimer += 1;
    if (this.minionSpawnTimer >= 900) { // Every 15 seconds at 60 FPS
      this.minionSpawnTimer = 0;

      this.lanes.forEach((lane) => {
        // Team 1 minions
        for (let i = 0; i < 3; i++) {
          const offsetY = (i - 1) * 25;
          this.minions.push(new Minion(
            lane.startX + 30,
            lane.startY + offsetY,
            1,
            '#4169E1',
            lane
          ));
        }

        // Team 2 minions
        for (let i = 0; i < 3; i++) {
          const offsetY = (i - 1) * 25;
          this.minions.push(new Minion(
            lane.endX - 30,
            lane.endY + offsetY,
            2,
            '#DC143C',
            lane
          ));
        }
      });
    }
  }

  createSkillEffect(caster, target) {
    const particles = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const speed = 200 + Math.random() * 100;
      particles.push(new Particle(
        caster.x, caster.y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        caster.color
      ));
    }
    this.particles.push(...particles);
  }

  createAttackEffect(caster, target) {
    const particles = [];
    for (let i = 0; i < 8; i++) {
      const dx = target.x - caster.x;
      const dy = target.y - caster.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const speed = 150;
      particles.push(new Particle(
        caster.x, caster.y,
        (dx / dist) * speed + (Math.random() - 0.5) * 50,
        (dy / dist) * speed + (Math.random() - 0.5) * 50,
        '#FFD700'
      ));
    }
    this.particles.push(...particles);
  }

  update(deltaTime) {
    if (this.gameState !== 'playing') return;

    this.time += deltaTime;

    // Update characters
    [...this.teams.team1, ...this.teams.team2].forEach(char => {
      char.update(deltaTime, this.map, [...this.teams.team1, ...this.teams.team2]);
    });

    // Update minions
    this.minions = this.minions.filter(minion => minion.hp > 0);
    this.minions.forEach(minion => {
      minion.update(deltaTime, this.map, [...this.teams.team1, ...this.teams.team2]);
    });

    // Update particles
    this.particles = this.particles.filter(p => p.life > 0);
    this.particles.forEach(p => p.update(deltaTime));

    // Spawn minions
    this.spawnMinions();

    // Check collisions
    this.checkCollisions();

    // AI for team 2
    this.updateAI();
  }

  updateAI() {
    this.teams.team2.forEach(char => {
      if (char.isDead()) return;

      const enemies = this.teams.team1.filter(c => !c.isDead());
      if (enemies.length === 0) return;

      const closest = this.findClosest(char, enemies);
      const dist = this.distance(char, closest);

      if (dist > 150) {
        char.moveTo(closest.x + (Math.random() - 0.5) * 50, 
                    closest.y + (Math.random() - 0.5) * 50);
      } else {
        if (Math.random() < 0.3) {
          char.useSkill(closest);
          this.createSkillEffect(char, closest);
        } else if (Math.random() < 0.5) {
          char.attack(closest);
          this.createAttackEffect(char, closest);
        }
      }
    });
  }

  checkCollisions() {
    // Character to character
    for (let i = 0; i < this.teams.team1.length; i++) {
      for (let j = 0; j < this.teams.team2.length; j++) {
        const char1 = this.teams.team1[i];
        const char2 = this.teams.team2[j];
        
        if (!char1.isDead() && !char2.isDead() && 
            this.distance(char1, char2) < char1.radius + char2.radius + 10) {
          const push = 2;
          const dx = char1.x - char2.x;
          const dy = char1.y - char2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0) {
            char1.x += (dx / dist) * push;
            char1.y += (dy / dist) * push;
            char2.x -= (dx / dist) * push;
            char2.y -= (dy / dist) * push;
          }
        }
      }
    }

    // Minion to character
    this.minions.forEach(minion => {
      if (minion.team === 1) {
        this.teams.team2.forEach(char => {
          if (!char.isDead() && this.distance(minion, char) < 40) {
            char.takeDamage(1.5);
          }
        });
      } else {
        this.teams.team1.forEach(char => {
          if (!char.isDead() && this.distance(minion, char) < 40) {
            char.takeDamage(1.5);
          }
        });
      }
    });
  }

  draw() {
    // Clear canvas with gradient
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, '#0a0e27');
    gradient.addColorStop(1, '#1a1f3a');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Draw lanes
    this.drawLanes();

    // Draw minions
    this.minions.forEach(minion => {
      minion.draw(this.ctx);
    });

    // Draw characters
    [...this.teams.team1, ...this.teams.team2].forEach(char => {
      char.draw(this.ctx);
    });

    // Draw particles
    this.particles.forEach(p => p.draw(this.ctx));

    // Draw UI
    this.drawUI();
  }

  drawLanes() {
    this.ctx.strokeStyle = 'rgba(100, 150, 255, 0.2)';
    this.ctx.lineWidth = 3;
    this.ctx.setLineDash([15, 10]);

    this.lanes.forEach(lane => {
      this.ctx.beginPath();
      this.ctx.moveTo(lane.startX, lane.startY);
      this.ctx.lineTo(lane.endX, lane.endY);
      this.ctx.stroke();
    });

    this.ctx.setLineDash([]);
  }

  drawUI() {
    const padding = 20;

    // Team info
    this.ctx.fillStyle = '#fff';
    this.ctx.font = 'bold 16px Arial';
    
    let team1Alive = this.teams.team1.filter(c => !c.isDead()).length;
    let team2Alive = this.teams.team2.filter(c => !c.isDead()).length;

    this.ctx.fillStyle = '#4169E1';
    this.ctx.fillText(`Team 1: ${team1Alive}`, padding, 30);
    
    this.ctx.fillStyle = '#DC143C';
    this.ctx.fillText(`Team 2: ${team2Alive}`, this.width - 200, 30);

    // Time
    this.ctx.fillStyle = '#FFD700';
    this.ctx.font = 'bold 18px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(`Time: ${Math.floor(this.time)}s`, this.width / 2, 30);
    this.ctx.textAlign = 'left';

    // Character info
    this.ctx.font = '14px Arial';
    this.ctx.fillStyle = '#fff';
    this.teams.team1.forEach((char, i) => {
      const y = 60 + i * 30;
      const color = this.selectedCharacter === char ? '#FFD700' : '#fff';
      this.ctx.fillStyle = color;
      
      const indicator = this.selectedCharacter === char ? '▶ ' : '  ';
      this.ctx.fillText(
        `${indicator}${char.name}: HP ${Math.floor(char.hp)}/${char.maxHp}`,
        padding, y
      );
    });

    // Selected character skill info
    if (this.selectedCharacter && !this.selectedCharacter.isDead()) {
      this.ctx.fillStyle = '#FFD700';
      this.ctx.font = 'bold 14px Arial';
      this.ctx.fillText(
        `Current Skill: ${this.selectedCharacter.currentSkill}`,
        padding, this.height - 30
      );
      
      this.ctx.fillStyle = '#fff';
      this.ctx.font = '12px Arial';
      this.ctx.fillText(
        `Cooldown: ${(this.selectedCharacter.skillCooldown[this.selectedCharacter.currentSkill] || 0).toFixed(1)}s`,
        padding, this.height - 10
      );
    }

    // Minion count
    this.ctx.fillStyle = '#00FF00';
    this.ctx.font = '14px Arial';
    this.ctx.fillText(`Minions: ${this.minions.length}`, this.width - 150, this.height - 10);

    // Update HTML stats
    document.getElementById('team1Stats').textContent = `${team1Alive}/3`;
    document.getElementById('team2Stats').textContent = `${team2Alive}/3`;
    document.getElementById('timeStats').textContent = `${Math.floor(this.time)}s`;
    document.getElementById('minionStats').textContent = this.minions.length;
  }

  startGameLoop() {
    const loop = () => {
      const now = Date.now();
      const deltaTime = (now - this.lastTime) / 1000;
      this.lastTime = now;

      this.update(deltaTime);
      this.draw();

      requestAnimationFrame(loop);
    };
    
    loop();
  }
}

class Character {
  constructor(x, y, team, name, color, skill) {
    this.x = x;
    this.y = y;
    this.team = team;
    this.name = name;
    this.color = color;
    this.baseSkill = skill;
    this.currentSkill = skill;
    
    this.radius = 25;
    this.maxHp = 150;
    this.hp = this.maxHp;
    this.speed = 200;
    this.level = 1;
    
    this.targetX = x;
    this.targetY = y;
    this.isMoving = false;
    
    this.skillCooldown = {};
    this.skillCooldown[skill] = 0;
    
    this.skills = ['shadowClone', 'chidori', 'healingTouch'];
    this.currentSkillIndex = this.skills.indexOf(skill);
  }

  switchSkill() {
    this.currentSkillIndex = (this.currentSkillIndex + 1) % this.skills.length;
    this.currentSkill = this.skills[this.currentSkillIndex];
  }

  update(deltaTime, map, allCharacters) {
    if (this.isDead()) return;

    // Movement
    if (this.isMoving) {
      const dx = this.targetX - this.x;
      const dy = this.targetY - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 8) {
        const moveX = (dx / distance) * this.speed * deltaTime;
        const moveY = (dy / distance) * this.speed * deltaTime;

        this.x += moveX;
        this.y += moveY;
      } else {
        this.isMoving = false;
      }
    }

    // Keep in bounds
    this.x = Math.max(this.radius, Math.min(map.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(map.height - this.radius, this.y));

    // Update cooldowns
    Object.keys(this.skillCooldown).forEach(skill => {
      if (this.skillCooldown[skill] > 0) {
        this.skillCooldown[skill] -= deltaTime;
      }
    });

    // Regenerate HP
    if (this.hp < this.maxHp) {
      this.hp += 15 * deltaTime;
      this.hp = Math.min(this.hp, this.maxHp);
    }
  }

  draw(ctx) {
    if (this.isDead()) return;

    // Character circle
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Team indicator
    ctx.fillStyle = this.team === 1 ? '#4169E1' : '#DC143C';
    ctx.beginPath();
    ctx.arc(this.x, this.y - this.radius - 15, 8, 0, Math.PI * 2);
    ctx.fill();

    // Name
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(this.name, this.x, this.y - this.radius - 25);
    ctx.textAlign = 'left';

    // HP bar
    const barWidth = 50;
    const barHeight = 6;
    ctx.fillStyle = '#333';
    ctx.fillRect(this.x - barWidth / 2, this.y + this.radius + 8, barWidth, barHeight);

    const hpPercent = this.hp / this.maxHp;
    ctx.fillStyle = hpPercent > 0.5 ? '#00FF00' : hpPercent > 0.25 ? '#FFD700' : '#FF4444';
    ctx.fillRect(this.x - barWidth / 2, this.y + this.radius + 8, hpPercent * barWidth, barHeight);

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.strokeRect(this.x - barWidth / 2, this.y + this.radius + 8, barWidth, barHeight);
  }

  moveTo(x, y) {
    this.targetX = x;
    this.targetY = y;
    this.isMoving = true;
  }

  attack(target) {
    if (target && !target.isDead()) {
      target.takeDamage(15);
    }
  }

  useSkill(target) {
    if (!target || target.isDead()) return;

    const skillName = this.currentSkill;
    if (this.skillCooldown[skillName] > 0) return;

    const skills = {
      shadowClone: { damage: 25, cooldown: 3 },
      chidori: { damage: 40, cooldown: 4 },
      healingTouch: { damage: -25, cooldown: 5 }
    };

    const skill = skills[skillName];
    if (!skill) return;

    if (skill.damage < 0) {
      this.hp = Math.min(this.hp - skill.damage, this.maxHp);
    } else {
      target.takeDamage(skill.damage);
    }

    this.skillCooldown[skillName] = skill.cooldown;
  }

  takeDamage(amount) {
    this.hp = Math.max(0, this.hp - amount);
  }

  isDead() {
    return this.hp <= 0;
  }
}

class Minion {
  constructor(x, y, team, color, lane) {
    this.x = x;
    this.y = y;
    this.team = team;
    this.color = color;
    this.lane = lane;
    
    this.radius = 10;
    this.hp = 25;
    this.maxHp = 25;
    this.speed = 100;
    this.damage = 5;
    this.life = 60; // Despawn after 60 seconds
  }

  update(deltaTime, map, characters) {
    if (this.hp <= 0) return;

    this.life -= deltaTime;

    // Move along lane
    const targetX = this.team === 1 ? this.lane.endX : this.lane.startX;
    const dx = targetX - this.x;
    const distance = Math.sqrt(dx * dx);

    if (distance > 5) {
      const moveX = (dx / distance) * this.speed * deltaTime;
      this.x += moveX;
    }

    // Keep in bounds
    this.x = Math.max(this.radius, Math.min(map.width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(map.height - this.radius, this.y));
  }

  draw(ctx) {
    if (this.hp <= 0) return;

    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.stroke();

    // HP bar
    ctx.fillStyle = '#00FF00';
    ctx.fillRect(this.x - 8, this.y - 15, (this.hp / this.maxHp) * 16, 3);
  }

  takeDamage(amount) {
    this.hp -= amount;
  }
}

class Particle {
  constructor(x, y, vx, vy, color) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.life = 1;
    this.maxLife = 1;
    this.size = 4;
  }

  update(deltaTime) {
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    this.vy += 100 * deltaTime; // Gravity
    this.life -= deltaTime;
    this.life = Math.max(0, this.life);
  }

  draw(ctx) {
    if (this.life <= 0) return;

    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.life / this.maxLife;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// Initialize game
window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const game = new Game(canvas);
});