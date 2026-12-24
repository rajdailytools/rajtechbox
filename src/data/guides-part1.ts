import type { TechGuide } from './guides-types';

const UPDATED = '2026-12-24';

export const TECH_GUIDES_PART_1: TechGuide[] = [
  {
    slug: 'technology-basics-for-beginners',
    title: 'Technology Basics for Beginners',
    category: 'Fundamentals',
    iconName: 'Cpu',
    tone: 'lavender',
    seoTitle: 'Technology Basics for Beginners — How Digital Devices Work | RajTechBox',
    metaDescription:
      'Learn the core building blocks of modern technology: binary data, hardware, software, networks, and cloud services explained clearly for beginners.',
    summary:
      'Understand how computers, smartphones, binary data, software, and the internet fit together in everyday digital life.',
    introduction:
      'Every smartphone message, video stream, and online calculator rests on a surprisingly small set of core principles. Understanding those fundamentals removes guesswork when choosing devices, diagnosing slow performance, or learning new digital tools.',
    keyTakeaways: [
      'Digital devices represent text, images, audio, and video using binary digits (bits: 0 and 1).',
      'Hardware executes physical instructions while software tells hardware what tasks to perform.',
      'Local storage keeps files permanently; RAM holds only what is actively running right now.',
      'Networking lets devices exchange packets across local Wi-Fi routers and the global internet.',
    ],
    sections: [
      {
        heading: 'From Bits and Bytes to Everyday Files',
        paragraphs: [
          'At the lowest level, transistors inside chips act as tiny switches representing off (0) or on (1). Grouping eight bits creates one byte, which is enough to encode a single basic ASCII character such as the letter A.',
          'Larger units scale in decimal SI powers of 1,000 (KB, MB, GB, TB) on storage labels, while operating systems often report binary IEC powers of 1,024 (KiB, MiB, GiB). That difference explains why a 512 GB drive shows fewer gigabytes inside Windows File Explorer.',
        ],
        table: {
          headers: ['Unit', 'Decimal (SI)', 'Binary (IEC)', 'Typical Example'],
          rows: [
            ['1 KB / KiB', '1,000 bytes', '1,024 bytes', 'Short plain-text note'],
            ['1 MB / MiB', '1,000 KB', '1,024 KiB', 'Compressed photo or short audio clip'],
            ['1 GB / GiB', '1,000 MB', '1,024 MiB', 'Standard HD movie segment or large app'],
            ['1 TB / TiB', '1,000 GB', '1,024 GiB', 'Full laptop SSD or external backup drive'],
          ],
        },
      },
      {
        heading: 'The Four Roles of Any Computing Device',
        paragraphs: [
          'Whether you hold a phone or sit in front of a desktop tower, every digital device follows the input-process-store-output loop. Touchscreens, keyboards, microphones, and cameras provide input; the processor executes calculations; memory and storage hold data; screens, speakers, and printers return output.',
        ],
        bullets: [
          'Input: Keyboard strokes, touch gestures, sensors, mouse clicks, and network packets.',
          'Processing: CPU and GPU chips performing arithmetic, logic, and graphics rendering.',
          'Storage: Fast temporary RAM plus persistent SSD, HDD, or flash memory.',
          'Output: Displays, audio speakers, notifications, and exported files.',
        ],
      },
      {
        heading: 'Why Local Tools Matter for Learning',
        paragraphs: [
          'Experimenting with browser-based converters makes abstract tech specs concrete. Converting decimal numbers to binary, calculating your display pixel density, or testing real file download speeds immediately clarifies what hardware numbers actually mean in daily use.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the difference between data and information?',
        answer:
          'Data refers to raw values such as numbers, timestamps, or characters. Information is structured, meaningful output produced when software processes that data—for example, turning bytes and connection speed into an estimated download time.',
      },
      {
        question: 'Why does a 256 GB phone have less usable space?',
        answer:
          'Part of the advertised decimal capacity is consumed by the decimal-to-binary unit conversion, plus the operating system, pre-installed system libraries, and reserved recovery partitions.',
      },
    ],
    relatedToolSlugs: ['binary-to-decimal-converter', 'storage-unit-converter', 'mb-to-gb-converter'],
    relatedGuideSlugs: ['computer-hardware-explained', 'computer-software-explained', 'ram-and-storage-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'computer-hardware-explained',
    title: 'Computer Hardware Explained',
    category: 'Hardware',
    iconName: 'Monitor',
    tone: 'bronze',
    seoTitle: 'Computer Hardware Explained — Essential Internal & External Parts | RajTechBox',
    metaDescription:
      'A clear breakdown of CPU, motherboard, RAM, SSD, GPU, PSU, cooling, and display hardware so you know what each component does inside a PC or laptop.',
    summary:
      'Learn what every major physical component inside a desktop or laptop does and how parts work together.',
    introduction:
      'Computer hardware encompasses every physical component you can touch—from the silicon processor hidden beneath a heatsink to the display glass and keyboard in front of you. Knowing how components interact makes upgrading, buying, and troubleshooting much easier.',
    keyTakeaways: [
      'The motherboard connects every internal component through high-speed electrical buses and power rails.',
      'Performance bottlenecks happen whenever one part (such as low RAM or an old HDD) holds back faster chips.',
      'Power supply units (PSUs) convert AC wall electricity into regulated DC voltages for internal electronics.',
      'Thermal design and cooling prevent modern CPUs and GPUs from throttling under sustained workloads.',
    ],
    sections: [
      {
        heading: 'Core Internal Components',
        paragraphs: [
          'Every general-purpose computer shares a core set of internal hardware modules. On desktops, most parts are modular and replaceable; on thin laptops and smartphones, many parts are soldered onto a compact mainboard or combined inside a System-on-Chip (SoC).',
        ],
        table: {
          headers: ['Component', 'Primary Role', 'Key Metric to Watch'],
          rows: [
            ['CPU', 'Executes system and app instructions', 'Cores, threads, clock speed, cache'],
            ['RAM', 'Fast temporary working memory', 'Capacity (GB), generation (DDR4/DDR5)'],
            ['Storage (SSD/HDD)', 'Long-term file and OS storage', 'Capacity, sequential & random read/write'],
            ['GPU', 'Renders 2D/3D graphics and parallel math', 'VRAM, shader cores, power draw'],
            ['PSU', 'Delivers stable DC power from wall outlet', 'Continuous wattage & efficiency rating'],
          ],
        },
      },
      {
        heading: 'Cooling, Power, and Expansion',
        paragraphs: [
          'Electricity flowing through billions of transistors generates heat. Desktops dissipate heat using fans, copper heat pipes, and liquid coolers; laptops use slim blower fans and vapor chambers; phones passively spread heat across metallic frames.',
          'Reliable power delivery matters just as much as raw speed. Estimating combined CPU, GPU, drive, and peripheral wattage helps you choose a PSU with safe headroom rather than running near 100% capacity.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which hardware upgrade makes an older computer feel fastest?',
        answer:
          'Replacing a mechanical hard drive (HDD) with an SSD and ensuring adequate RAM (typically 16 GB for modern multitasking) usually produces the most noticeable everyday responsiveness improvement.',
      },
      {
        question: 'What is a System-on-Chip (SoC)?',
        answer:
          'An SoC integrates the CPU, GPU, memory controller, wireless modems, and specialized accelerators onto a single silicon package, maximizing power efficiency inside smartphones, tablets, and compact laptops.',
      },
    ],
    relatedToolSlugs: ['psu-wattage-estimator', 'laptop-ram-usage-calculator', 'laptop-storage-calculator'],
    relatedGuideSlugs: ['computer-processor-explained', 'ram-and-storage-explained', 'gpu-and-graphics-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'computer-software-explained',
    title: 'Computer Software Explained',
    category: 'Fundamentals',
    iconName: 'Layers',
    tone: 'plum',
    seoTitle: 'Computer Software Explained — System, Application & Firmware | RajTechBox',
    metaDescription:
      'Discover how firmware, operating systems, drivers, desktop apps, and web applications layer on top of hardware to run everyday tasks.',
    summary:
      'Understand the layers of software from firmware and device drivers up to desktop programs and browser apps.',
    introduction:
      'Without software, even the fastest processor is just a piece of silicon consuming electricity. Software is the organized set of instructions that tells hardware how to boot, manage memory, draw interfaces, connect to the internet, and solve practical problems.',
    keyTakeaways: [
      'Firmware (like UEFI/BIOS) initializes hardware immediately when power turns on.',
      'System software (operating systems and drivers) bridges physical components and user apps.',
      'Application software serves direct user goals such as browsing, editing, coding, or calculating.',
      'Open-source software publishes source code for inspection, while proprietary software restricts redistribution.',
    ],
    sections: [
      {
        heading: 'The Software Stack Explained',
        paragraphs: [
          'Modern computing organizes software into distinct layers so programmers do not need to rewrite low-level hardware instructions for every new app. Each layer exposes clean interfaces to the layer above it.',
        ],
        bullets: [
          'Firmware / UEFI: Stored on non-volatile board memory to test hardware and start the bootloader.',
          'Kernel & Drivers: Translate generic commands into exact electrical signals for Wi-Fi cards, SSDs, and GPUs.',
          'Operating System Services: Manage user accounts, windows, filesystems, permissions, and security updates.',
          'Applications: Native executables, mobile apps, command-line tools, and browser-based web apps.',
        ],
      },
      {
        heading: 'Native Apps vs. Web Applications',
        paragraphs: [
          'Native applications are compiled for a specific OS such as Windows, macOS, Android, or iOS, offering direct access to hardware APIs and offline execution. Web applications run inside standards-compliant browsers using HTML, CSS, and JavaScript, working across platforms without installation.',
          'Many modern utility platforms combine the best of both approaches by processing user inputs locally inside browser memory while avoiding unnecessary server uploads.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a device driver?',
        answer:
          'A device driver is specialized system software that lets the operating system communicate accurately with a specific hardware model, such as a printer, graphics card, or Bluetooth adapter.',
      },
      {
        question: 'Why do software updates matter?',
        answer:
          'Updates patch discovered security vulnerabilities, fix crashes, improve hardware compatibility, and occasionally boost performance or battery efficiency.',
      },
    ],
    relatedToolSlugs: ['json-formatter', 'code-minifier', 'laptop-ram-usage-calculator'],
    relatedGuideSlugs: ['operating-systems-guide', 'browser-technology-guide', 'software-development-guide'],
    updatedDate: UPDATED,
  },
  {
    slug: 'operating-systems-guide',
    title: 'Operating Systems Guide',
    category: 'Operating Systems',
    iconName: 'Settings2',
    tone: 'lavender',
    seoTitle: 'Operating Systems Guide — Windows, macOS, Linux, Android & iOS | RajTechBox',
    metaDescription:
      'Compare how operating systems manage processes, memory, filesystems, and security across Windows, macOS, Linux, Android, and iOS.',
    summary:
      'See how operating systems coordinate CPU time, memory protection, filesystems, and apps across desktop and mobile.',
    introduction:
      'An operating system (OS) is the master coordinator of your device. It decides which program gets processor time, prevents one buggy app from reading another app’s memory, organizes files into folders, and enforces permissions.',
    keyTakeaways: [
      'The kernel operates in privileged mode to mediate safe access to CPU, RAM, storage, and hardware.',
      'Preemptive multitasking rapidly switches CPU cores across processes so apps appear to run simultaneously.',
      'Filesystems (NTFS, APFS, ext4) track filenames, folders, permissions, and exact storage blocks.',
      'Desktop and mobile operating systems optimize differently for multitasking freedom versus battery longevity.',
    ],
    sections: [
      {
        heading: 'Core Responsibilities of an OS',
        paragraphs: [
          'Modern operating systems handle four critical jobs continuously in the background: process scheduling, virtual memory management, filesystem organization, and security isolation.',
          'When you run out of physical RAM, the OS swaps less-active memory pages onto storage (swap space or pagefile). Because SSDs are much slower than RAM, heavy swapping leads to noticeable stutters and slow tab switching.',
        ],
      },
      {
        heading: 'Comparing Major Operating Systems',
        paragraphs: [
          'Choosing an OS depends on the software ecosystem, hardware flexibility, and workflow you need rather than one universally “best” system.',
        ],
        table: {
          headers: ['Operating System', 'Primary Devices', 'Filesystem', 'Standout Strength'],
          rows: [
            ['Windows', 'Desktops & laptops', 'NTFS', 'Broad hardware & PC gaming compatibility'],
            ['macOS', 'Apple desktops & laptops', 'APFS', 'Tight hardware integration & Unix terminal'],
            ['Linux', 'Servers, PCs, embedded', 'ext4 / Btrfs', 'Open-source control, stability & low overhead'],
            ['Android', 'Phones, tablets, TVs', 'ext4 / F2FS', 'Wide device choice & customization'],
            ['iOS', 'iPhone', 'APFS', 'Long software updates & strict sandboxing'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'What is the difference between 32-bit and 64-bit operating systems?',
        answer:
          'A 64-bit OS can address vastly more RAM (far beyond the roughly 4 GB practical limit of 32-bit systems) and process wider data chunks per CPU instruction, making it standard on modern hardware.',
      },
      {
        question: 'Can one computer run more than one operating system?',
        answer:
          'Yes. You can either dual-boot two operating systems on separate partitions (choosing one at startup) or run a guest OS inside a virtual machine using tools like VirtualBox, Hyper-V, or WSL.',
      },
    ],
    relatedToolSlugs: ['laptop-ram-usage-calculator', 'laptop-storage-calculator', 'timestamp-converter'],
    relatedGuideSlugs: ['windows-tips-and-tricks', 'linux-basics', 'android-technology-guide'],
    updatedDate: UPDATED,
  },
  {
    slug: 'windows-tips-and-tricks',
    title: 'Windows Tips and Tricks',
    category: 'Operating Systems',
    iconName: 'Laptop',
    tone: 'bronze',
    seoTitle: 'Windows Tips and Tricks — Practical Shortcuts & Speed Tweaks | RajTechBox',
    metaDescription:
      'Boost everyday productivity on Windows with built-in keyboard shortcuts, Task Manager startup control, clipboard history, snap layouts, and storage cleanup.',
    summary:
      'Practical built-in Windows shortcuts and maintenance habits to keep your PC responsive and organized.',
    introduction:
      'Windows already includes powerful multitasking, diagnostic, and cleanup utilities that many users overlook. Mastering built-in shortcuts and startup settings saves time every day without installing extra third-party “booster” apps.',
    keyTakeaways: [
      'Use Win + V to enable multi-item clipboard history and paste previously copied snippets.',
      'Trim unnecessary Startup Apps inside Task Manager (Ctrl + Shift + Esc) to shorten boot times.',
      'Use Storage Sense to clear temporary installation files and recycle bin clutter automatically.',
      'Virtual desktops (Win + Ctrl + D) keep work, study, and personal windows separated.',
    ],
    sections: [
      {
        heading: 'High-Impact Keyboard Shortcuts',
        paragraphs: [
          'Keyboard shortcuts keep your hands moving continuously instead of hunting through nested menus. Start with five core combinations until they become muscle memory.',
        ],
        table: {
          headers: ['Shortcut', 'Action'],
          rows: [
            ['Win + V', 'Open Clipboard History (turn on once to save copied items)'],
            ['Win + Shift + S', 'Capture a rectangular, window, or fullscreen screenshot'],
            ['Ctrl + Shift + Esc', 'Open Task Manager directly'],
            ['Win + Arrow Keys', 'Snap active window cleanly to half or quarter screen'],
            ['Win + L', 'Lock your workstation immediately when stepping away'],
          ],
        },
      },
      {
        heading: 'Safe Performance Maintenance',
        paragraphs: [
          'Avoid registry cleaners claiming dramatic speed miracles. Instead, open Task Manager’s Startup tab and disable auto-launch apps you rarely need immediately after sign-in, keep at least 15–20% of your SSD free for wear leveling and updates, and check Windows Update for security patches.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I check which app is slowing down my Windows laptop?',
        answer:
          'Press Ctrl + Shift + Esc to open Task Manager, select the Processes tab, and sort by CPU, Memory, or Disk to spot background apps consuming abnormal resources.',
      },
      {
        question: 'Is disabling startup apps safe?',
        answer:
          'Yes—disabling an app from Startup only stops it from launching automatically at boot; the program remains installed and works normally whenever you open it manually.',
      },
    ],
    relatedToolSlugs: ['laptop-ram-usage-calculator', 'laptop-storage-calculator', 'laptop-battery-backup-estimator'],
    relatedGuideSlugs: ['troubleshooting-common-computer-problems', 'technology-productivity-tips', 'operating-systems-guide'],
    updatedDate: UPDATED,
  },
  {
    slug: 'linux-basics',
    title: 'Linux Basics',
    category: 'Operating Systems',
    iconName: 'Terminal',
    tone: 'plum',
    seoTitle: 'Linux Basics — Essential Concepts, Distros & Terminal Commands | RajTechBox',
    metaDescription:
      'Learn Linux fundamentals including distributions, directory hierarchy, file permissions, package managers, and essential terminal commands for beginners.',
    summary:
      'An approachable introduction to Linux distributions, filesystem layout, permissions, and everyday shell commands.',
    introduction:
      'Linux powers the vast majority of cloud servers, Android devices, routers, and developer workstations worldwide. Learning Linux fundamentals pays off whether you manage websites, write code, or revive an older laptop with a lightweight distribution.',
    keyTakeaways: [
      'A Linux distribution bundles the Linux kernel with system utilities, a desktop environment, and a package manager.',
      'Everything in Linux—including storage drives and many hardware devices—appears inside a single directory tree starting at /.',
      'Permissions separate owner, group, and others with read (r), write (w), and execute (x) flags.',
      'Package managers (apt, dnf, pacman) install and verify updates from trusted repositories.',
    ],
    sections: [
      {
        heading: 'Core Linux Commands Every Beginner Should Know',
        paragraphs: [
          'While modern desktop distributions offer polished graphical interfaces, the command line (shell) gives fast, repeatable control over files, networking, and automation.',
        ],
        table: {
          headers: ['Command', 'Purpose'],
          rows: [
            ['pwd', 'Print the full path of your current working directory'],
            ['ls -la', 'List all files including hidden dotfiles and permissions'],
            ['cd /path', 'Change directory to the specified folder'],
            ['cp / mv / rm', 'Copy, move/rename, or delete files (use rm carefully)'],
            ['grep "term" file', 'Search text lines inside files quickly'],
            ['df -h', 'Check available disk space in human-readable units'],
          ],
        },
      },
      {
        heading: 'Understanding Popular Distributions',
        paragraphs: [
          'Beginners generally pick Ubuntu, Linux Mint, or Fedora for straightforward hardware support and large community documentation. Developers and server administrators frequently encounter Debian or Ubuntu LTS because of their predictable security update cycles.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What does sudo mean in Linux commands?',
        answer:
          'sudo stands for “superuser do.” It temporarily executes a single command with administrative privileges so you avoid staying logged in as the root user during routine tasks.',
      },
      {
        question: 'Can I try Linux without deleting Windows?',
        answer:
          'Yes. You can boot a live Linux USB stick without modifying your hard drive, install WSL (Windows Subsystem for Linux), or run a virtual machine inside Windows.',
      },
    ],
    relatedToolSlugs: ['regex-tester', 'subnet-calculator', 'hash-generator'],
    relatedGuideSlugs: ['operating-systems-guide', 'internet-and-networking-basics', 'programming-fundamentals'],
    updatedDate: UPDATED,
  },
  {
    slug: 'android-technology-guide',
    title: 'Android Technology Guide',
    category: 'Operating Systems',
    iconName: 'Smartphone',
    tone: 'lavender',
    seoTitle: 'Android Technology Guide — Architecture, Battery & Privacy Tips | RajTechBox',
    metaDescription:
      'Explore how Android manages apps, sandboxing, adaptive battery, refresh rates, permissions, and storage across smartphones and tablets.',
    summary:
      'Learn how Android runs apps safely, manages mobile RAM and battery health, and protects user permissions.',
    introduction:
      'Built on a modified Linux kernel, Android runs on billions of smartphones, tablets, TVs, and wearables across dozens of hardware manufacturers. Understanding Android’s permission model, display refresh rates, and battery optimization helps you get longer life from any phone.',
    keyTakeaways: [
      'Each Android app runs inside its own sandboxed UID so apps cannot freely inspect each other’s private files.',
      'Runtime permissions let you grant camera, microphone, or location access only while an app is active.',
      'Higher screen refresh rates (90–120 Hz) feel smoother but draw extra display and GPU power.',
      'App cache speeds up loading; clear only problem caches rather than clearing app data unless resetting.',
    ],
    sections: [
      {
        heading: 'Battery Health and Charging Basics',
        paragraphs: [
          'Lithium-ion batteries degrade gradually with heat and total charge cycles. Fast charging negotiates higher voltage or current with temperature monitoring, tapering down sharply past roughly 80% to protect the cell chemistry.',
          'Keeping the phone cool while charging, using certified USB-PD chargers, and avoiding prolonged extreme heat help preserve long-term usable battery capacity.',
        ],
      },
      {
        heading: 'Permissions, Updates, and Storage Hygiene',
        paragraphs: [
          'Reviewing Permission Manager periodically ensures unused apps do not retain background location or notification access. Security patches and Google Play System Updates close browser and kernel vulnerabilities independently of major OS upgrades.',
        ],
        bullets: [
          'Check Display Settings: adaptive refresh rate balances smoothness and battery life.',
          'Audit Storage: large messaging videos and offline maps typically consume the most space.',
          'Enable Play Protect & two-factor authentication on your primary account.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I force-close all background Android apps to save battery?',
        answer:
          'Generally no. Android manages paused apps in memory efficiently; force-closing and constantly reloading frequently used apps forces the CPU to work harder and can use more energy.',
      },
      {
        question: 'What is the difference between clearing cache and clearing data?',
        answer:
          'Clearing cache removes temporary thumbnails and downloaded fragments safely. Clearing data resets the app completely—erasing logins, drafts, and local settings.',
      },
    ],
    relatedToolSlugs: ['mobile-charging-time-calculator', 'mobile-battery-backup-estimator', 'phone-storage-calculator'],
    relatedGuideSlugs: ['ios-basics', 'password-security-guide', 'data-privacy-guide'],
    updatedDate: UPDATED,
  },
  {
    slug: 'ios-basics',
    title: 'iOS Basics',
    category: 'Operating Systems',
    iconName: 'Smartphone',
    tone: 'rose',
    seoTitle: 'iOS Basics — How iPhone Software, Security & Battery Work | RajTechBox',
    metaDescription:
      'A practical guide to iOS essentials: app sandboxing, iCloud backups, Focus modes, battery health metrics, privacy labels, and everyday shortcuts.',
    summary:
      'Understand core iPhone software features including privacy controls, battery health, backups, and storage management.',
    introduction:
      'Apple’s iOS pairs custom silicon with tightly integrated software, emphasizing predictable touch responsiveness, strict app sandboxing, and multi-year security update support. Knowing its built-in controls keeps your data backed up and private.',
    keyTakeaways: [
      'Every iOS app operates inside an isolated sandbox and must ask explicit consent for tracking or sensitive sensors.',
      'Optimized Battery Charging delays topping up from 80% to 100% until just before your usual unplug time.',
      'App Privacy Reports reveal which network domains and sensors installed apps access.',
      'Regular encrypted backups (iCloud or computer) protect photos, messages, and app states before switching devices.',
    ],
    sections: [
      {
        heading: 'Smart Storage and Offloading',
        paragraphs: [
          'If your iPhone approaches full capacity, iOS offers “Offload Unused Apps,” which removes the app binary while preserving its personal documents and settings locally until you tap the icon again to reinstall.',
          'Large photo and video libraries can consume tens of gigabytes quickly—especially 4K 60fps clips—so checking video resolution settings helps control storage growth.',
        ],
      },
      {
        heading: 'Security and Privacy Controls',
        paragraphs: [
          'Use Face ID or Touch ID paired with a strong alphanumeric passcode rather than a simple 4-digit PIN. Keeping Automatic Security Responses enabled ensures critical Safari and system patches arrive promptly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should I consider replacing an iPhone battery?',
        answer:
          'Manufacturers typically design lithium-ion phone batteries to retain around 80% maximum capacity after several hundred full cycles; below roughly 80%, noticeably shorter screen-on time is common.',
      },
      {
        question: 'Does Background App Refresh drain battery quickly?',
        answer:
          'Turning off Background App Refresh for non-essential shopping or social apps can curb unnecessary background data usage and modestly stretch battery life.',
      },
    ],
    relatedToolSlugs: ['phone-screen-resolution-checker', 'video-file-size-estimator', 'mobile-data-usage-calculator'],
    relatedGuideSlugs: ['android-technology-guide', 'data-privacy-guide', 'cybersecurity-basics'],
    updatedDate: UPDATED,
  },
  {
    slug: 'computer-processor-explained',
    title: 'Computer Processor Explained',
    category: 'Hardware',
    iconName: 'Cpu',
    tone: 'gold',
    seoTitle: 'Computer Processor (CPU) Explained — Cores, Threads, GHz & Cache | RajTechBox',
    metaDescription:
      'Understand how a CPU works with clear explanations of cores, threads, clock speed (GHz), IPC, L1/L2/L3 cache, and thermal throttling.',
    summary:
      'Decode CPU spec sheets: cores, threads, clock speeds, cache tiers, IPC, and real-world laptop vs desktop speed.',
    introduction:
      'The Central Processing Unit (CPU) acts as your computer’s general-purpose decision maker, executing billions of tiny fetch-decode-execute cycles every second. Comparing CPUs accurately requires looking beyond just gigahertz.',
    keyTakeaways: [
      'Clock speed (GHz) measures cycles per second, but Instructions Per Cycle (IPC) varies across generations.',
      'Multiple cores run parallel workloads (compiling, rendering, multitasking); single-core speed drives snappy UI feel.',
      'L1, L2, and L3 caches keep frequently used data inches from execution units to avoid waiting on slower RAM.',
      'Thermal throttling intentionally lowers clock speed when cooling cannot dissipate sustained heat.',
    ],
    sections: [
      {
        heading: 'Reading a CPU Spec Sheet Properly',
        paragraphs: [
          'Two CPUs labeled “3.5 GHz” can perform very differently if one completes 30% more work per clock cycle thanks to newer architecture, wider execution pipelines, and larger cache.',
        ],
        table: {
          headers: ['Spec Term', 'What It Actually Means', 'When It Matters Most'],
          rows: [
            ['Cores', 'Independent processing engines on one die', 'Video export, VMs, heavy multitasking'],
            ['Threads', 'Concurrent instruction streams (e.g., SMT)', 'Parallel productivity workloads'],
            ['Boost Clock', 'Short peak GHz under light thermal load', 'Opening apps, single-threaded games'],
            ['Cache (L1–L3)', 'Ultra-fast on-chip SRAM memory', 'Games, databases, code compilation'],
            ['TDP / Power', 'Heat/power design target in watts', 'Laptop battery life & fan noise'],
          ],
        },
      },
      {
        heading: 'x86 vs. ARM Architectures',
        paragraphs: [
          'Traditional desktop PCs use x86-64 instruction sets focused on maximum compatibility and sustained high-wattage performance. Smartphones and many newer laptops adopt ARM architectures engineered for strong performance per watt and cool, quiet operation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are more CPU cores always better for everyday browsing?',
        answer:
          'Not always. Light browsing, office editing, and everyday apps benefit strongly from fast single-core IPC and sufficient RAM rather than extreme core counts designed for servers or 3D rendering.',
      },
      {
        question: 'Why does my laptop slow down only after 10 minutes of heavy work?',
        answer:
          'That pattern usually points to thermal or power throttling: once the heatsink saturates with heat, the CPU trims its boost clock to remain within safe silicon temperature limits.',
      },
    ],
    relatedToolSlugs: ['psu-wattage-estimator', 'power-consumption-calculator', 'laptop-power-consumption-calculator'],
    relatedGuideSlugs: ['computer-hardware-explained', 'ram-and-storage-explained', 'gpu-and-graphics-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'ram-and-storage-explained',
    title: 'RAM and Storage Explained',
    category: 'Hardware',
    iconName: 'HardDrive',
    tone: 'bronze',
    seoTitle: 'RAM vs Storage Explained — Memory, Capacity & Speed Differences | RajTechBox',
    metaDescription:
      'Learn the exact difference between volatile RAM and permanent storage (SSD/HDD), how much capacity you need, and why multitasking eats memory.',
    summary:
      'Clear up the most common hardware confusion: how temporary RAM differs from permanent disk storage.',
    introduction:
      'Many buyers mix up RAM (“memory”) and disk storage because both are measured in gigabytes. Yet they perform completely different roles inside phones, laptops, and desktops.',
    keyTakeaways: [
      'RAM is volatile working memory: fast, cleared completely on shutdown, and sized in GB (e.g., 8–32 GB).',
      'Storage (SSD/HDD/UFS) keeps operating systems, apps, and photos permanently when power is off.',
      'Running low on RAM forces slow disk swapping; running low on storage blocks downloads and updates.',
      'Dual-channel RAM (two matched sticks) delivers higher memory bandwidth on most desktop and laptop boards.',
    ],
    sections: [
      {
        heading: 'The Desk and Filing Cabinet Analogy',
        paragraphs: [
          'Picture your storage drive as a filing cabinet holding every document, photo, and tool you own. RAM is the desk surface where you spread out only the items you are actively editing right now. A bigger desk lets you keep more browser tabs, design files, and spreadsheets open without constantly walking back to the cabinet.',
        ],
        table: {
          headers: ['Feature', 'RAM (Memory)', 'Storage (SSD / HDD)'],
          rows: [
            ['Persistence', 'Volatile (clears at power off)', 'Persistent (retains data offline)'],
            ['Typical Size', '8 GB to 64 GB', '256 GB to 4 TB+'],
            ['Access Speed', 'Ultra-fast (nanoseconds)', 'Fast (SSD) to slower (HDD)'],
            ['Primary Job', 'Active apps, tabs, OS buffers', 'Saved files, apps, OS installation'],
          ],
        },
      },
      {
        heading: 'How Much RAM Do You Actually Need?',
        paragraphs: [
          '8 GB handles light web browsing and basic office tasks, though modern browsers with dozens of tabs quickly approach that ceiling. 16 GB is a balanced sweet spot for general multitasking, students, and most developers; 32 GB+ helps virtual machines, video editing, and heavy creative suites.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can deleting photos speed up RAM?',
        answer:
          'No—deleting stored photos frees permanent disk space, not active RAM. Freeing RAM means closing active background apps or heavy browser tabs.',
      },
      {
        question: 'What is “virtual RAM” on smartphones?',
        answer:
          'Some phones carve out a slice of internal flash storage to hold paused background apps. It helps prevent reloads slightly, though flash storage is far slower than real LPDDR RAM.',
      },
    ],
    relatedToolSlugs: ['laptop-ram-usage-calculator', 'data-storage-calculator', 'gb-to-mb-converter'],
    relatedGuideSlugs: ['ssd-vs-hdd', 'computer-hardware-explained', 'technology-basics-for-beginners'],
    updatedDate: UPDATED,
  },
  {
    slug: 'ssd-vs-hdd',
    title: 'SSD vs HDD',
    category: 'Hardware',
    iconName: 'HardDrive',
    tone: 'lavender',
    seoTitle: 'SSD vs HDD — Speed, Reliability, NVMe & Best Use Cases | RajTechBox',
    metaDescription:
      'Compare Solid State Drives (SATA & NVMe SSD) against mechanical Hard Disk Drives (HDD) across boot speed, durability, noise, lifespan, and cost per terabyte.',
    summary:
      'Side-by-side comparison of NVMe SSDs, SATA SSDs, and spinning HDDs so you pick the right drive for each job.',
    introduction:
      'Choosing between a Solid State Drive (SSD) and a Hard Disk Drive (HDD) dramatically affects how responsive a computer feels. While SSDs dominate operating system boot drives, spinning HDDs remain cost-effective for large archival backups.',
    keyTakeaways: [
      'SSDs store data electronically in NAND flash chips with zero moving parts.',
      'HDDs read and write magnetic platters using a mechanical spinning arm, making them vulnerable to drops.',
      'NVMe SSDs connect directly via PCIe lanes for much higher throughput than legacy SATA cables.',
      'HDDs still offer lower price per terabyte for bulky cold backups and media libraries.',
    ],
    sections: [
      {
        heading: 'Direct Comparison: HDD vs. SATA SSD vs. NVMe SSD',
        paragraphs: [
          'The biggest real-world advantage of an SSD is random 4K access latency—finding thousands of tiny OS and app files instantaneously instead of physically moving a read/write head across a spinning platter.',
        ],
        table: {
          headers: ['Trait', 'Mechanical HDD', 'SATA SSD', 'NVMe M.2 SSD'],
          rows: [
            ['Moving Parts', 'Yes (platters & arm)', 'No', 'No'],
            ['Shock Resistance', 'Low (drop sensitive)', 'High', 'High'],
            ['Typical Seq. Speed', '~80–200 MB/s', '~500–550 MB/s', '~2,000–7,000+ MB/s'],
            ['Noise / Heat', 'Audible hum / clicks', 'Silent / cool', 'Silent / warm under load'],
            ['Best Role', 'Bulk archive & backups', 'Budget OS upgrades', 'Primary OS, apps & editing'],
          ],
        },
      },
      {
        heading: 'Taking Care of SSD Lifespan',
        paragraphs: [
          'Modern SSDs comfortably handle years of normal desktop workloads measured in TBW (terabytes written). Avoid running traditional disk defragmentation on SSDs—instead, keep TRIM enabled and leave roughly 15% free capacity so the drive controller can balance wear efficiently.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do SSDs make internet downloads faster?',
        answer:
          'Only if your internet connection is faster than the drive’s sustained write speed. On typical broadband speeds, download time depends mainly on your ISP bandwidth rather than SSD vs HDD.',
      },
      {
        question: 'Should I still keep a separate backup if I use an SSD?',
        answer:
          'Yes. Both SSDs and HDDs can fail unexpectedly. Follow the 3-2-1 backup habit: keep three copies of critical files across two storage types with one copy stored off-site.',
      },
    ],
    relatedToolSlugs: ['storage-unit-converter', 'tb-to-gb-converter', 'data-transfer-time-calculator'],
    relatedGuideSlugs: ['ram-and-storage-explained', 'computer-hardware-explained', 'cloud-computing-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'gpu-and-graphics-explained',
    title: 'GPU and Graphics Explained',
    category: 'Hardware',
    iconName: 'Monitor',
    tone: 'plum',
    seoTitle: 'GPU and Graphics Explained — Integrated vs Dedicated & VRAM | RajTechBox',
    metaDescription:
      'Learn how Graphics Processing Units render pixels, accelerate video editing and AI workloads, and how integrated GPUs compare with dedicated graphics cards.',
    summary:
      'Understand GPUs, VRAM, resolution math, integrated vs dedicated graphics, and parallel computing.',
    introduction:
      'A Graphics Processing Unit (GPU) trades single-core complexity for thousands of simpler parallel cores. Originally built to render triangles and pixels on displays, modern GPUs also accelerate video encoding, photo filters, CAD modeling, and machine learning.',
    keyTakeaways: [
      'Integrated GPUs share system RAM and save laptop battery; dedicated GPUs carry faster private VRAM.',
      'Higher display resolutions multiply pixel counts steeply—4K renders four times the pixels of 1080p.',
      'Hardware video encoders inside GPUs let you export or stream H.264/HEVC video with minimal CPU load.',
      'Dedicated graphics cards significantly increase total system wattage and cooling needs.',
    ],
    sections: [
      {
        heading: 'Integrated vs. Dedicated Graphics',
        paragraphs: [
          'For web browsing, office work, coding, and HD streaming, modern integrated graphics built directly into the CPU package deliver crisp performance while keeping laptops thin and cool.',
          'Dedicated graphics cards plug into PCIe slots (or laptop mainboards with extra heat pipes) and bring large pools of high-bandwidth VRAM—essential for 3D gaming, multi-layer 4K/8K timelines, and local AI model inference.',
        ],
      },
      {
        heading: 'Why Display Resolution Affects GPU Load',
        paragraphs: [
          'Every frame drawn on screen computes color values for every pixel. Full HD (1920×1080) contains about 2.07 million pixels; QHD (2560×1440) has 3.69 million; 4K UHD (3840×2160) contains 8.29 million. Higher refresh rates multiply that work every second.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens when a GPU runs out of VRAM?',
        answer:
          'When textures or AI tensors exceed dedicated VRAM, the system spills data into much slower system RAM across PCIe, causing stuttering frame drops or failed renders.',
      },
      {
        question: 'Does a better GPU improve everyday web browsing speed?',
        answer:
          'Only minimally. Web browsers benefit from GPU compositing, but modern integrated graphics already handle smooth scrolling and 4K video decoding effortlessly.',
      },
    ],
    relatedToolSlugs: ['laptop-display-resolution-checker', 'ppi-calculator', 'psu-wattage-estimator'],
    relatedGuideSlugs: ['computer-hardware-explained', 'machine-learning-explained', 'artificial-intelligence-basics'],
    updatedDate: UPDATED,
  },
  {
    slug: 'internet-and-networking-basics',
    title: 'Internet and Networking Basics',
    category: 'Networking & Security',
    iconName: 'Wifi',
    tone: 'lavender',
    seoTitle: 'Internet and Networking Basics — Routers, Packets, Bandwidth & Ping | RajTechBox',
    metaDescription:
      'Understand how data travels from your phone or laptop over Wi-Fi, modems, routers, and fiber backbones—including bandwidth, latency (ping), and packet switching.',
    summary:
      'Learn how Wi-Fi, routers, packets, bandwidth, and latency work together whenever you load a website.',
    introduction:
      'The internet is a global network of smaller interconnected networks communicating through shared protocols (TCP/IP). Knowing the difference between bandwidth, latency, Wi-Fi signal strength, and routing helps solve slow connections quickly.',
    keyTakeaways: [
      'Data travels in small numbered packets that are reassembled into exact order at the destination.',
      'Bandwidth (Mbps) measures capacity—how much data fits per second—while ping (ms) measures round-trip delay.',
      'Internet plans advertise megabits per second (Mbps), while file browsers show megabytes per second (MB/s): divide Mbps by 8.',
      'Wired Ethernet remains steadier than Wi-Fi for low-latency calls, gaming, and large transfers.',
    ],
    sections: [
      {
        heading: 'Modem, Router, and Switch Roles',
        paragraphs: [
          'A modem translates signals from your ISP line (fiber, cable, or DSL) into digital Ethernet data. A router directs traffic between your private local network (LAN) and the public internet (WAN), while Wi-Fi access points broadcast wireless radio links inside your home.',
          'Many ISP boxes combine modem, router, switch, and Wi-Fi access point into a single gateway unit.',
        ],
      },
      {
        heading: 'Mbps vs. MB/s Explained',
        paragraphs: [
          'Eight bits make one byte. If you pay for a 100 Mbps connection, the theoretical ceiling is 12.5 MB/s (100 ÷ 8), and real-world throughput is slightly lower due to protocol overhead and Wi-Fi interference.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does my video call lag even with high download speed?',
        answer:
          'Video calls rely heavily on upload bandwidth, low latency (ping), and low packet loss/jitter rather than raw download speed alone.',
      },
      {
        question: 'Why is 5 GHz Wi-Fi faster than 2.4 GHz but shorter range?',
        answer:
          'Higher-frequency 5 GHz radio waves carry more data bandwidth and face less household interference, but they attenuate faster when passing through thick concrete or brick walls.',
      },
    ],
    relatedToolSlugs: ['mbps-to-mbs-converter', 'download-time-calculator', 'ping-converter'],
    relatedGuideSlugs: ['ip-address-explained', 'dns-explained', 'vpn-technology-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'ip-address-explained',
    title: 'IP Address Explained',
    category: 'Networking & Security',
    iconName: 'Network',
    tone: 'bronze',
    seoTitle: 'IP Address Explained — IPv4, IPv6, Public vs Private & Subnets | RajTechBox',
    metaDescription:
      'Learn how IPv4 and IPv6 addresses route internet packets, why home routers use private RFC 1918 ranges, and how CIDR subnet masks divide networks.',
    summary:
      'Decode IPv4 vs IPv6, public vs private local addresses, NAT, and CIDR subnetting clearly.',
    introduction:
      'Every device communicating on a TCP/IP network needs a logical numerical address—just like a postal street address ensures letters reach the right building. IP addresses identify both the network and the specific host inside that network.',
    keyTakeaways: [
      'IPv4 uses 32-bit dotted-decimal addresses (about 4.3 billion total), while IPv6 uses 128-bit hexadecimal.',
      'Private ranges (10.x.x.x, 172.16–31.x.x, 192.168.x.x) stay inside local networks and cannot route publicly.',
      'Network Address Translation (NAT) allows dozens of home devices to share one public ISP IPv4 address.',
      'CIDR notation (like /24) tells routers how many leading bits represent the network prefix.',
    ],
    sections: [
      {
        heading: 'IPv4 vs. IPv6 at a Glance',
        paragraphs: [
          'Because the world exhausted spare unallocated IPv4 addresses years ago, IPv6 expands the address space dramatically using eight groups of four hexadecimal digits.',
        ],
        table: {
          headers: ['Feature', 'IPv4', 'IPv6'],
          rows: [
            ['Bit Length', '32 bits', '128 bits'],
            ['Notation', '192.168.1.10 (decimal)', '2001:0db8::1 (hexadecimal)'],
            ['Approx. Addresses', '~4.3 billion', '~3.4 × 10³⁸'],
            ['Common Private Range', 'RFC 1918 (e.g., 192.168.0.0/16)', 'Unique Local (fc00::/7)'],
          ],
        },
      },
      {
        heading: 'How Subnets Split a Network',
        paragraphs: [
          'A subnet mask separates the network portion from the device (host) portion. For example, a /24 mask (255.255.255.0) reserves 256 total IPv4 addresses—leaving 254 usable host addresses after subtracting the network and broadcast addresses.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can an offline IP tool find someone’s physical street address?',
        answer:
          'No. Offline IP inspection tools only analyze mathematical syntax, RFC scope (private vs public), binary/hex conversions, and class. Even online GeoIP databases typically provide only approximate city or ISP regions.',
      },
      {
        question: 'What is 127.0.0.1 (localhost)?',
        answer:
          '127.0.0.1 is the IPv4 loopback address pointing back to the same device you are using—commonly used by developers testing local web servers.',
      },
    ],
    relatedToolSlugs: ['ip-address-info-tool', 'subnet-calculator', 'binary-to-decimal-converter'],
    relatedGuideSlugs: ['dns-explained', 'internet-and-networking-basics', 'vpn-technology-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'dns-explained',
    title: 'DNS Explained',
    category: 'Networking & Security',
    iconName: 'Globe',
    tone: 'plum',
    seoTitle: 'DNS Explained — How Domain Names Turn Into IP Addresses | RajTechBox',
    metaDescription:
      'Discover how the Domain Name System resolves website names into IP addresses, what A/AAAA/CNAME/MX records do, and why DNS caching speeds up browsing.',
    summary:
      'See how DNS works like the internet’s phonebook—from recursive resolvers to record types and TTL caching.',
    introduction:
      'Humans remember readable names like rajtechbox.online, whereas network routers connect strictly to numeric IP addresses. The Domain Name System (DNS) translates between the two automatically in milliseconds every time you click a link.',
    keyTakeaways: [
      'DNS resolution queries recursive resolvers, root servers, TLD servers (.com/.online), and authoritative servers.',
      'Common DNS records include A (IPv4), AAAA (IPv6), CNAME (alias), MX (email routing), and TXT (verification).',
      'Time To Live (TTL) dictates how long devices cache an answer before checking again.',
      'Encrypted DNS (DoH / DoT) protects DNS queries from casual eavesdropping on public Wi-Fi.',
    ],
    sections: [
      {
        heading: 'Essential DNS Record Types',
        paragraphs: [
          'Every domain publishes a small zone file listing records that tell browsers and mail servers where to direct traffic.',
        ],
        table: {
          headers: ['Record', 'Purpose', 'Example Use'],
          rows: [
            ['A', 'Maps domain to an IPv4 address', 'Point website to server IP'],
            ['AAAA', 'Maps domain to an IPv6 address', 'Enable IPv6 web traffic'],
            ['CNAME', 'Aliases one hostname to another', 'Point www to root domain or CDN'],
            ['MX', 'Directs incoming email servers', 'Deliver mail to provider inbox'],
            ['TXT', 'Stores text metadata / proofs', 'SPF, DKIM & domain ownership checks'],
          ],
        },
      },
      {
        heading: 'Why DNS Changes Take Time',
        paragraphs: [
          'When a website owner changes a server IP, resolvers around the world continue serving the old cached record until the previous TTL expires. That is why DNS propagation can take anywhere from a few minutes to several hours.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does changing DNS make my download bandwidth faster?',
        answer:
          'DNS does not boost raw Mbps transfer speed, but a reliable nearby resolver can shorten the initial lookup pause when opening brand-new websites.',
      },
      {
        question: 'What is DNS over HTTPS (DoH)?',
        answer:
          'DoH wraps DNS queries inside encrypted HTTPS traffic so local Wi-Fi operators cannot trivially read or tamper with domain name lookups in plaintext.',
      },
    ],
    relatedToolSlugs: ['ip-address-info-tool', 'url-encoder', 'ping-converter'],
    relatedGuideSlugs: ['ip-address-explained', 'website-technology-explained', 'vpn-technology-explained'],
    updatedDate: UPDATED,
  },
  {
    slug: 'vpn-technology-explained',
    title: 'VPN Technology Explained',
    category: 'Networking & Security',
    iconName: 'ShieldCheck',
    tone: 'gold',
    seoTitle: 'VPN Technology Explained — Encryption Tunnels, Privacy & Limits | RajTechBox',
    metaDescription:
      'Understand how Virtual Private Networks encrypt traffic, hide your IP from destination sites, protect public Wi-Fi, and what VPNs cannot protect you against.',
    summary:
      'Learn how VPN tunneling works, when it genuinely helps security, and common privacy myths to avoid.',
    introduction:
      'A Virtual Private Network (VPN) creates an encrypted software tunnel between your device and a remote VPN server. Traffic leaves that server appearing to come from the VPN’s IP address instead of your home or café network.',
    keyTakeaways: [
      'VPNs encrypt traffic between your device and the VPN server—useful on untrusted public Wi-Fi.',
      'Modern protocols like WireGuard and OpenVPN provide strong cryptography with minimal speed loss.',
      'A VPN shifts trust from your ISP to your VPN provider—choosing a trustworthy provider matters.',
      'VPNs do not protect against phishing links, weak passwords, malware, or browser cookie logins.',
    ],
    sections: [
      {
        heading: 'When a VPN Genuinely Helps',
        paragraphs: [
          'Businesses use site-to-site or remote-access VPNs so employees can reach internal company tools safely over the public internet. Everyday travelers benefit from VPN encryption when connecting laptops or phones to open airport, hotel, or café Wi-Fi.',
        ],
      },
      {
        heading: 'What a VPN Cannot Do',
        paragraphs: [
          'Even with a VPN active, logging into an account reveals who you are to that website, and HTTPS already encrypts web page payloads between your browser and modern sites. Phishing emails, reused passwords, and malicious downloads remain major risks regardless of VPN use.',
        ],
        bullets: [
          'Expect slightly lower throughput and slightly higher ping because traffic routes through an extra hop.',
          'Always avoid unknown “free” VPN apps that monetize browsing logs.',
          'Combine VPN hygiene with strong unique passwords and two-factor authentication.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does a VPN make me completely anonymous online?',
        answer:
          'No. A VPN masks your source IP from destination websites, but browser fingerprinting, logged-in accounts, cookies, and payment details can still identify you.',
      },
      {
        question: 'Why does my internet feel slower when connected to a VPN?',
        answer:
          'Encryption adds modest CPU work, and routing packets through a geographically distant VPN server increases round-trip distance (latency). Selecting a closer server minimizes delay.',
      },
    ],
    relatedToolSlugs: ['password-generator', 'hash-generator', 'ping-converter'],
    relatedGuideSlugs: ['data-privacy-guide', 'cybersecurity-basics', 'ip-address-explained'],
    updatedDate: UPDATED,
  },
];
