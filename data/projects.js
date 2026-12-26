/**
 * Embedded & Hardware Projects Portfolio Data
 * Edit directly or use the built-in Project Manager to export a new copy of this file.
 * Every project supports its own `youtubeUrl` (video or channel link) and optional `githubUrl`.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Giritharan R.",
    role: "Embedded Systems & Hardware Engineer",
    eyebrow: "Embedded Systems • Firmware • Hardware",
    tagline:
      "Building microcontroller projects, interactive display systems, custom power electronics, and practical prototypes—documented step by step on YouTube and GitHub.",
    aboutText:
      "I am Giritharan R., an embedded systems and hardware builder focused on turning ideas into working electronics. From ESP32 firmware and custom OLED/TFT display animations to KiCad regulator boards and power electronics, I design, debug, and share practical builds across hardware and code.",
    location: "India",
    email: "giridharanramesh3@gmail.com",
    github: "https://github.com/gt-jack",
    youtube: "https://www.youtube.com/@jack_projects",
    pcbPortfolio: "https://gt-jack.github.io/pcb-portfolio/",
    avatar: "assets/profile-giritharan.jpg",
    heroMedia: "assets/esp32-oled/azhage_preview.gif",
    heroCaptionTitle: "ESP32 OLED Bitmap Animation",
    heroCaptionTag: "FEATURED BUILD",
    adminPassword: "embedded-admin-2026"
  },

  categories: [
    "Embedded Systems",
    "Embedded & AI",
    "Simulations"
  ],

  skills: [
    {
      group: "Microcontrollers & Platforms",
      items: ["ESP32", "Arduino", "8051", "Raspberry Pi", "PIC (Simulations)", "AVR"]
    },
    {
      group: "Firmware, AI & Modules",
      items: [
        "Embedded C/C++",
        "Python",
        "Offline Voice Recognition Module",
        "Various Sensors & Modules",
        "OLED (SSD1306)",
        "TFT LCD",
        "I2C / SPI / UART"
      ]
    },
    {
      group: "Hardware & Power",
      items: ["Voltage Regulation", "PCB Layout", "Power Electronics", "Zero PCB Soldering", "Bench Debugging"]
    },
    {
      group: "Documentation & Tools",
      items: [
        "LinkedIn",
        "Git & GitHub",
        "GitHub Pages",
        "YouTube Build Logs",
        "KiCad",
        "Keil uVision",
        "Proteus",
        "Wokwi",
        "Arduino IDE",
        "Thonny IDE",
        "AI Agentic IDEs"
      ]
    }
  ],

  projects: [
    {
      id: "smart-home-automation",
      title: "Smart Home Automation",
      category: "Embedded Systems",
      platform: "Arduino IDE • Wokwi Simulator",
      tools: "DHT11 • I2C LCD • IR Intruder • LDR Auto-Light",
      description:
        "Group college project: Arduino-based smart home automation system soldered on a zero PCB (perfboard), featuring an IR sensor for intruder detection with buzzer alerts, an LDR sensor for automatic light control via relays, DHT11 temperature/humidity monitoring on a 16x2 I2C LCD, and serial command control. Team: Giritharan R, Nishanth R, Gokul S, Keerthi JP.",
      highlights: [
        "Team Members: Giritharan R, Nishanth R, Gokul S, Keerthi JP",
        "Fully assembled and soldered on a zero PCB (perfboard) for a compact, reliable hardware build",
        "IR sensor for intruder detection triggering instant buzzer alerts",
        "LDR sensor for automatic lights switching via relay module",
        "Live temperature, humidity, and street-light status on a 16x2 I2C LCD (0x27)",
        "High-temperature overheat alert (>40°C) with on-screen warning banner",
        "Serial command interface (relay/fan control & silent mode) for voice/desktop assistant integration"
      ],
      tags: ["Arduino", "Zero PCB", "Smart Home", "IR Sensor", "LDR Sensor", "DHT11", "I2C LCD", "Relays"],
      media: [
        {
          src: "assets/smart-home-automation/main.png",
          type: "image",
          caption: "Smart Home Automation hardware setup"
        },
        {
          src: "assets/smart-home-automation/shot-1.png",
          type: "image",
          caption: "System screenshot 1"
        },
        {
          src: "assets/smart-home-automation/shot-2.png",
          type: "image",
          caption: "System screenshot 2"
        }
      ],
      youtubeUrl: "",
      linkedinUrl:
        "https://www.linkedin.com/posts/giritharan-r-776338336_arduino-iot-ai-activity-7360480902537179136-eg3w?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFRpMUoBf-r2CYBli2Lhs4Dz4WAXTX1FR3w",
      linkedinLabel: "View on LinkedIn",
      githubUrl: "https://github.com/gt-jack/smart-home-automation"
    },
    {
      id: "friday-desktop-ai",
      title: "FRIDAY — Voice AI × Embedded Hardware",
      category: "Embedded & AI",
      platform: "Arduino Serial • Python AI",
      tools: "PySerial (COM3, 9600) • Custom Voice AI • Relays",
      description:
        "Custom-built voice AI that talks directly to real-world hardware over UART serial (COM3, 9600 baud). Speak a command to switch relays and lights instantly—fused with wake-word control, offline speech, and hands-free PC automation.",
      highlights: [
        "Bidirectional Hardware–AI Serial Bridge: PySerial connects FRIDAY to Arduino UNO over COM3 at 9600 baud, sending live commands (b'1' / b'0') to control lights and relays by voice",
        "Wake-word listener ('FRIDAY' / 'hi nova') with speech recognition and offline pyttsx3 TTS",
        "Desktop automation via PyAutoGUI: app launching (Chrome, VS Code, Notepad, WhatsApp), typing, mouse & volume control",
        "Voice utilities: save notes to file, save spoken audio as MP3, Wikipedia lookups, YouTube playback, Google search, jokes, and calculator"
      ],
      tags: ["Python", "Arduino Serial", "Hardware-AI Bridge", "PySerial", "Voice AI", "PyAutoGUI"],
      media: [
        {
          src: "assets/friday-desktop-ai/preview-late.jpg",
          type: "image",
          caption: "Friday Desktop AI live terminal demo (Google search command)"
        },
        {
          src: "assets/friday-desktop-ai/preview-mid.jpg",
          type: "image",
          caption: "Voice recognition and speech-to-text note capture"
        },
        {
          src: "assets/friday-desktop-ai/preview.gif",
          type: "image",
          caption: "Animated recording preview"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "https://lnkd.in/p/drSwpQAe",
      linkedinLabel: "View on LinkedIn",
      githubUrl: "https://github.com/gt-jack/Friday-desktop-AI"
    },
    {
      id: "bluetooth-rc",
      title: "Bluetooth RC Car (GT-RC)",
      category: "Embedded Systems",
      platform: "ESP32 • Arduino IDE",
      tools: "BluetoothSerial • L298N Motor Driver • DC Motors",
      description:
        "Wireless smartphone-controlled RC car built on an ESP32 using BluetoothSerial ('GT-RC'). Receives real-time directional commands (Forward, Backward, Left, Right, Stop) to drive dual DC motors through an H-bridge driver.",
      highlights: [
        "ESP32 classic Bluetooth SPP server advertised as 'GT-RC' via BluetoothSerial",
        "Responsive single-character command protocol (F / G / L / R / S) with serial monitor echo",
        "Clean 4-pin motor driver control (GPIO 12, 14, 27, 26) for differential steering"
      ],
      tags: ["ESP32", "Bluetooth", "RC Car", "Robotics", "Motor Driver"],
      media: [
        {
          src: "assets/bluetooth-rc/preview.jpg",
          type: "image",
          caption: "Bluetooth RC Car hardware preview"
        },
        {
          src: "assets/bluetooth-rc/demo.mp4",
          type: "video",
          caption: "Live Bluetooth RC Car driving demo"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "https://lnkd.in/p/dAau8m4P",
      linkedinLabel: "View on LinkedIn",
      githubUrl: "https://github.com/gt-jack/ARDUINO-ESP32_PROJECTS/tree/main/BLUETOOTH_RC"
    },
    {
      id: "line-follower",
      title: "Line Follower Robot",
      category: "Embedded Systems",
      platform: "ESP32 • Arduino IDE",
      tools: "Dual IR Sensors • LEDC PWM • Motor Driver",
      description:
        "Autonomous line-following robot powered by an ESP32 with dual IR sensors and hardware PWM speed control (ESP32 Arduino Core 3.x ledcAttach). Tracks paths smoothly with independent forward and turning speeds.",
      highlights: [
        "Dual IR reflectance sensors (GPIO 34 & 35) for real-time track detection",
        "ESP32 Core 3.x LEDC PWM speed control on ENA (GPIO 25) and ENB (GPIO 33)",
        "Tuned differential turning logic for straight tracking, sharp corners, and stop states"
      ],
      tags: ["ESP32", "Line Follower", "IR Sensor", "PWM", "Robotics"],
      media: [
        {
          src: "assets/line-follower/img-1.jpg",
          type: "image",
          caption: "Line Follower Robot build view 1"
        },
        {
          src: "assets/line-follower/img-2.jpg",
          type: "image",
          caption: "Line Follower Robot build view 2"
        },
        {
          src: "assets/line-follower/demo-1.mp4",
          type: "video",
          caption: "Live track-following demo"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "https://lnkd.in/p/dHNEvBVU",
      linkedinLabel: "View on LinkedIn",
      githubUrl: "https://github.com/gt-jack/ARDUINO-ESP32_PROJECTS/tree/main/LINE_FOLLOWER"
    },
    {
      id: "obstacle-avoiding",
      title: "Obstacle Avoiding Robot",
      category: "Embedded Systems",
      platform: "ESP32 • Arduino IDE",
      tools: "HC-SR04 Ultrasonic • Servo Scanner • LEDC PWM",
      description:
        "Autonomous ESP32 robot using an HC-SR04 ultrasonic sensor mounted on a sweeping servo to scan left and right when obstacles are detected within 20 cm, then steer automatically toward the clearer path.",
      highlights: [
        "Real-time distance measurement via HC-SR04 (TRIG GPIO 32, ECHO GPIO 34)",
        "Servo-mounted scanner (GPIO 18) sweeps 150° left and 30° right to pick the clearest direction",
        "ESP32 LEDC PWM motor speed control on ENA (GPIO 25) and ENB (GPIO 33)"
      ],
      tags: ["ESP32", "Ultrasonic", "HC-SR04", "Servo", "Robotics"],
      media: [
        {
          src: "assets/obstacle-avoiding/img-1.jpg",
          type: "image",
          caption: "Obstacle Avoiding Robot build view 1"
        },
        {
          src: "assets/obstacle-avoiding/img-2.jpg",
          type: "image",
          caption: "Obstacle Avoiding Robot build view 2"
        },
        {
          src: "assets/obstacle-avoiding/img-3.jpg",
          type: "image",
          caption: "Obstacle Avoiding Robot build view 3"
        },
        {
          src: "assets/obstacle-avoiding/demo.mp4",
          type: "video",
          caption: "Live obstacle avoidance demo"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "",
      githubUrl: "https://github.com/gt-jack/ARDUINO-ESP32_PROJECTS/tree/main/OBSTACLE_AVOIDING"
    },
    {
      id: "rtos-health-monitoring",
      title: "RTOS Health Monitoring System",
      category: "Embedded & AI",
      platform: "ESP32 • FreeRTOS • Arduino IDE",
      tools: "FreeRTOS Tasks • DHT11 • Pulse • SSD1306 OLED • VC02 Voice",
      description:
        "Group college project: multitasking ESP32 health monitoring and voice-controlled automation system powered by FreeRTOS. Runs three non-blocking concurrent tasks for vital sensors, live OLED telemetry, and offline VC02 voice relay control. Team: Giritharan R, Gokul S, Bharani Dharan, Guruprasath G.",
      highlights: [
        "Team Members: Giritharan R, Gokul S, Bharani Dharan, Guruprasath G",
        "3 concurrent FreeRTOS tasks: sensorTask (1000 ms), displayTask (2000 ms), and voiceTask (50 ms)",
        "Monitors room temp & humidity (DHT11), body temperature (LM35/TMP36), and heart rate (Pulse Sensor)",
        "Live telemetry readout on a 0.96″ SSD1306 I2C OLED display (128×64)",
        "Offline VC02 voice recognition module over UART2 (GPIO 16/17) controlling light, fan, and emergency buzzer relays"
      ],
      tags: ["ESP32", "FreeRTOS", "Zero PCB", "Health Monitor", "OLED", "VC02 Voice", "Multitasking"],
      media: [
        {
          src: "assets/rtos-health/main.jpg",
          type: "image",
          fit: "contain",
          caption: "Powered RTOS Health Monitoring board with live OLED telemetry"
        },
        {
          src: "assets/rtos-health/full-setup.jpg",
          type: "image",
          fit: "contain",
          caption: "Complete bench setup with ESP32, VC02 voice module, fan, relays & battery pack"
        },
        {
          src: "assets/rtos-health/assembly.jpg",
          type: "image",
          fit: "contain",
          caption: "Zero PCB assembly & component layout"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "https://lnkd.in/p/dHGM2Dix",
      linkedinLabel: "View on LinkedIn",
      githubUrl: "https://github.com/gt-jack/ARDUINO-ESP32_PROJECTS/tree/main/rtos_health_monitoring"
    },
    {
      id: "pic-projects",
      title: "PIC Microcontroller Projects (8 Builds)",
      category: "Simulations",
      platform: "PIC • Proteus Simulation",
      tools: "Embedded C • UART • Parallel Comms • LCD",
      description:
        "Collection of 8 PIC microcontroller simulation projects covering GPIO control, timers, displays, buzzer patterns, parallel communication, and UART serial communication.",
      highlights: [
        "Digital Clock (simulated with live time display)",
        "LCD Interfacing & custom message display",
        "UART Serial Communication & Parallel Communication",
        "LED Blinking, LED Chaser, Buzzer Pattern & Power-On Reset Indicator"
      ],
      tags: ["PIC", "Proteus", "Simulations", "UART", "LCD", "Embedded C"],
      media: [
        {
          src: "assets/pic-projects/digital-clock.png",
          type: "image",
          fit: "contain",
          caption: "Digital Clock simulation in Proteus"
        },
        {
          src: "assets/pic-projects/lcd-interfacing.png",
          type: "image",
          fit: "contain",
          caption: "LCD Interfacing simulation"
        },
        {
          src: "assets/pic-projects/uart-comm.jpg",
          type: "image",
          fit: "contain",
          caption: "UART Serial Communication simulation"
        },
        {
          src: "assets/pic-projects/parallel-comm.jpg",
          type: "image",
          fit: "contain",
          caption: "Parallel Communication simulation"
        },
        {
          src: "assets/pic-projects/led-chaser.jpg",
          type: "image",
          fit: "contain",
          caption: "LED Chaser simulation"
        },
        {
          src: "assets/pic-projects/buzzer-pattern.jpg",
          type: "image",
          fit: "contain",
          caption: "Buzzer Pattern simulation"
        },
        {
          src: "assets/pic-projects/poweron-reset.jpg",
          type: "image",
          fit: "contain",
          caption: "Power-On Reset Indicator simulation"
        },
        {
          src: "assets/pic-projects/led-blinking.jpg",
          type: "image",
          fit: "contain",
          caption: "1-LED Blinking simulation"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "",
      githubUrl: "https://github.com/gt-jack/PIC_PROJECTS"
    },
    {
      id: "8051-projects",
      title: "8051 Microcontroller Projects (10 Builds)",
      category: "Simulations",
      platform: "8051 • Keil uVision • Proteus",
      tools: "Embedded C • 7-Segment • LCD • DC Motor • Timers",
      description:
        "Collection of 10 classic 8051 microcontroller simulation projects built with Keil uVision and Proteus—ranging from LED & switch interfacing to stopwatch, temperature display, digital dice, DC motor, and traffic light control.",
      highlights: [
        "Stopwatch, Temperature Display & Digital Dice with 7-Segment (CC)",
        "Traffic Light Controller & DC Motor ON/OFF control",
        "LCD Display Message interfacing",
        "LED Blink, LED with Switch & LED Chasing patterns"
      ],
      tags: ["8051", "Keil uVision", "Proteus", "Simulations", "LCD", "7-Segment"],
      media: [
        {
          src: "assets/8051-projects/traffic-light.jpg",
          type: "image",
          fit: "contain",
          caption: "Traffic Light Controller simulation"
        },
        {
          src: "assets/8051-projects/lcd-message.png",
          type: "image",
          fit: "contain",
          caption: "LCD Display Message simulation in Proteus"
        },
        {
          src: "assets/8051-projects/stopwatch.jpg",
          type: "image",
          fit: "contain",
          caption: "Stopwatch simulation"
        },
        {
          src: "assets/8051-projects/digital-dice.jpg",
          type: "image",
          fit: "contain",
          caption: "Digital Dice & 7-Segment simulation"
        },
        {
          src: "assets/8051-projects/7seg-display.jpg",
          type: "image",
          fit: "contain",
          caption: "7-Segment Display (Common Cathode) simulation"
        },
        {
          src: "assets/8051-projects/dc-motor.jpg",
          type: "image",
          fit: "contain",
          caption: "DC Motor ON/OFF simulation"
        },
        {
          src: "assets/8051-projects/led-chasing.jpg",
          type: "image",
          fit: "contain",
          caption: "LED Chasing simulation"
        },
        {
          src: "assets/8051-projects/led-switch.jpg",
          type: "image",
          fit: "contain",
          caption: "1-LED with Switch simulation"
        },
        {
          src: "assets/8051-projects/led-blink.jpg",
          type: "image",
          fit: "contain",
          caption: "1-LED Blink simulation"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "",
      githubUrl: "https://github.com/gt-jack/8051_PROJECTS"
    },
    {
      id: "offline-disaster-comm",
      title: "Offline Disaster Communication (LoRa)",
      category: "Embedded Systems",
      platform: "ESP32 • LoRa (SX1278) • Arduino IDE • KiCad",
      tools: "RA-02 433 MHz • ILI9341 TFT • Touch • KiCad PCB",
      description:
        "Group college project: two-way off-grid emergency messaging system built with dual ESP32 nodes, RA-02 / SX1278 LoRa transceivers (433 MHz), and calibrated ILI9341 TFT touchscreens. Enables victims/patients and rescue/caregiver teams to exchange one-tap alerts, custom typed messages, and live RSSI replies without internet or cellular networks.",
      highlights: [
        "100% off-grid bidirectional LoRa 433 MHz link (RA-02 / SX1278) requiring zero Wi-Fi or cellular coverage",
        "Patient Node UI: one-tap EMERGENCY, NEED FOOD, SAFE, and custom on-screen keyboard messaging",
        "Caregiver / Rescue Node UI: color-coded alert dashboard, alert counter, RSSI signal display, and quick replies (HELP COMING, RECEIVED, WAIT, Custom Reply)",
        "Shared SPI bus integration connecting ILI9341 320×240 TFT, XPT2046 resistive touch, and LoRa radio on each ESP32",
        "Custom PCB design completed in KiCad; home PCB fabrication attempt failed, so the working prototype runs on wired hardware",
        "Includes both patient.ino and caregiver.ino firmware"
      ],
      tags: ["ESP32", "LoRa", "SX1278", "433MHz", "ILI9341 TFT", "Touchscreen", "Disaster Relief"],
      media: [
        {
          src: "assets/offline-disaster-comm/img-7.jpeg",
          type: "image",
          caption: "Dual live LoRa TFT nodes alongside the custom PCB layout"
        },
        {
          src: "assets/offline-disaster-comm/demo.mp4",
          type: "video",
          caption: "Live two-way offline LoRa communication demo"
        },
        {
          src: "assets/offline-disaster-comm/img-2.jpeg",
          type: "image",
          fit: "contain",
          caption: "Hardware setup view 2"
        },
        {
          src: "assets/offline-disaster-comm/img-3.jpeg",
          type: "image",
          fit: "contain",
          caption: "Hardware setup view 3"
        },
        {
          src: "assets/offline-disaster-comm/img-4.jpeg",
          type: "image",
          fit: "contain",
          caption: "Hardware setup view 4"
        },
        {
          src: "assets/offline-disaster-comm/img-5.jpeg",
          type: "image",
          fit: "contain",
          caption: "Hardware setup view 5"
        },
        {
          src: "assets/offline-disaster-comm/img-6.jpeg",
          type: "image",
          fit: "contain",
          caption: "Hardware setup view 6"
        },
        {
          src: "assets/offline-disaster-comm/img-1.jpeg",
          type: "image",
          fit: "contain",
          caption: "Dual touchscreen interface test"
        }
      ],
      youtubeUrl: "",
      linkedinUrl: "https://lnkd.in/p/diaUEsy9",
      linkedinLabel: "View on LinkedIn",
      githubUrl: "https://github.com/gt-jack/ARDUINO-ESP32_PROJECTS/tree/main/OFFLINE_DISASTER_COMMUNICATION"
    }
  ]
};
