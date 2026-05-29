# ⚔️ Anime MOBA Game - Cờ Liên Quân Style

Một game MOBA (Multiplayer Online Battle Arena) kiểu cờ liên quân với nhân vật anime, gameplay mượt và các kỹ năng độc đáo.

## 🎮 Tính năng

- **3 Nhân vật Anime:**
  - 🟠 **Naruto** - Shadow Clone (25 DMG, cooldown 3s)
  - 🔵 **Sasuke** - Chidori (40 DMG, cooldown 4s)
  - 💗 **Sakura** - Healing Touch (Hồi 25 HP, cooldown 5s)

- **Gameplay mượt:**
  - 60 FPS smooth animation
  - AI tự động cho Team Red
  - Hệ thống HP + hồi máu tự động
  - Collision detection tối ưu

- **MOBA Mechanics:**
  - 3 lanes (Top, Mid, Bot)
  - Minion spawning tự động mỗi 15 giây
  - Team vs Team combat
  - Skill system với cooldown
  - Particle effects cho kỹ năng

## 🎮 Hướng dẫn chơi

### Điều khiển
- **🖱️ Click chuột** - Di chuyển nhân vật xanh (Team 1)
- **Q** - Sử dụng kỹ năng hiện tại
- **E** - Chuyển kỹ năng khác
- **Space** - Tấn công gần nhất
- **1, 2, 3** - Chọn nhân vật để điều khiển

### Cơ chế trò chơi
1. Bạn điều khiển Team Blue (bên trái)
2. Team Red (bên phải) sẽ tự động chiến đấu
3. Các minion sẽ spawn mỗi 15 giây
4. Tiêu diệt nhân vật địch để thắng
5. Minion sẽ tấn công nhân vật gần nhất

## 🚀 Cách chạy

1. Tải repository này
2. Mở file `index.html` trong trình duyệt
3. Bắt đầu chơi!

```bash
git clone https://github.com/nonek14122007/anime-moba-game.git
cd anime-moba-game
# Mở index.html trong trình duyệt
```

## 📁 Cấu trúc tập tin

```
anime-moba-game/
├── index.html       # File HTML chính
├── game.js          # Logic game
└── README.md        # Hướng dẫn
```

## 🛠️ Công nghệ sử dụng

- **HTML5 Canvas** - Vẽ game
- **Vanilla JavaScript** - Game logic
- **CSS3** - Styling

## 📊 Các class chính

### Game
- Quản lý game loop
- Update logic
- Vẽ game world
- Xử lý collision

### Character
- Nhân vật chính (Naruto, Sasuke, Sakura)
- Hệ thống kỹ năng
- AI tự động

### Minion
- Minion spawner
- Di chuyển theo lane
- Tấn công nhân vật

### Particle
- Hiệu ứng kỹ năng
- Hiệu ứng tấn công

## 🎨 Màu sắc đội

- **Team 1 (Blue)**: `#4169E1` - Xanh dương
- **Team 2 (Red)**: `#DC143C` - Đỏ
- **UI**: `#FFD700` - Vàng

## 💡 Điểm có thể cải tiến

- [ ] Thêm nhiều nhân vật anime khác
- [ ] Thêm tháp phòng thủ (tower)
- [ ] Hệ thống level và ability upgrade
- [ ] Thêm map mới
- [ ] Multiplayer online
- [ ] Sound effects
- [ ] Shop mua trang bị
- [ ] Minimap

## 📝 License

MIT License - Tự do sử dụng và chỉnh sửa

## 👨‍💻 Tác giả

**nonek14122007** - Game Developer

---

**Chúc bạn chơi vui! 🎮⚔️**
