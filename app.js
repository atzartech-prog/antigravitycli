// Antigravity CLI Companion - Javascript Application Logic

// Database of all TUI Commands
const COMMANDS_DATABASE = [
    { name: "/add-dir", category: "workspace", desc: "Adds a new directory path to the active project workspace." },
    { name: "/agents", category: "workspace", desc: "Lists all active subagents and custom agents." },
    { name: "/artifact", category: "workspace", desc: "Opens the TUI artifact viewer for detailed results." },
    { name: "/btw", category: "control", desc: "Asks a quick side-question without starting a full agent run." },
    { name: "/changelog", category: "info", desc: "Displays the product changelog and release notes." },
    { name: "/clear", category: "control", desc: "Clears the terminal screen and scrollback buffer." },
    { name: "/config", category: "control", desc: "Opens the TUI configuration panel to customize settings." },
    { name: "/context", category: "workspace", desc: "Lists all files and symbols currently in the agent's context." },
    { name: "/copy", category: "control", desc: "Copies the last agent response to the system clipboard." },
    { name: "/credits", category: "info", desc: "Displays third-party software licenses and attributions." },
    { name: "/diff", category: "workspace", desc: "Displays the current codebase diff of changes made by the agent." },
    { name: "/exit", category: "control", desc: "Exits the active Antigravity CLI session." },
    { name: "/fast", category: "control", desc: "Toggles Fast Mode for typing delays and thought visualization." },
    { name: "/feedback", category: "info", desc: "Opens the product feedback and bug reporting form." },
    { name: "/fork", category: "control", desc: "Forks the current conversation into a new thread, preserving history." },
    { name: "/help", category: "info", desc: "Displays the help menu with commands and keyboard shortcuts." },
    { name: "/hooks", category: "workspace", desc: "Lists all registered lifecycle hooks." },
    { name: "/keybindings", category: "control", desc: "Configures a list of all active CLI keyboard shortcuts." },
    { name: "/logout", category: "control", desc: "Logs out of the active Google account session." },
    { name: "/mcp", category: "workspace", desc: "Lists active MCP servers and their exposed tools." },
    { name: "/model", category: "control", desc: "Changes the active Gemini model for the session." },
    { name: "/open", category: "workspace", desc: "Opens a file in your preferred local editor (e.g., vim, VS Code)." },
    { name: "/permissions", category: "workspace", desc: "Manages tool execution permissions (allow/deny lists)." },
    { name: "/planning", category: "workspace", desc: "Opens the interactive graphical planning and task list editor." },
    { name: "/rename", category: "control", desc: "Renames the active conversation thread." },
    { name: "/resume", category: "control", desc: "Resumes a past conversation thread by ID or name." },
    { name: "/rewind", category: "control", desc: "Rewinds the conversation history to a previous checkpoint." },
    { name: "/skills", category: "workspace", desc: "Lists all active agent skills and capabilities." },
    { name: "/statusline", category: "control", desc: "Toggles the terminal status line at the bottom." },
    { name: "/tasks", category: "workspace", desc: "Displays the active task list and execution progress." },
    { name: "/title", category: "control", desc: "Toggles or configures the terminal title." },
    { name: "/usage", category: "info", desc: "Displays token usage and session cost statistics." }
];

// App State
let activeTab = "dashboard";
let isFastMode = false;
let terminalHistory = [];
let historyIndex = -1;

// Initialize Elements
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initCommandExplorer();
    initSettingsConfigurator();
    initTerminalSimulator();
    initGlobalSearch();
});

// 1. Navigation Panel
function initNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const tabId = item.getAttribute("data-tab");
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    activeTab = tabId;
    
    // Update nav item active states
    document.querySelectorAll(".nav-item").forEach(item => {
        if (item.getAttribute("data-tab") === tabId) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Update visible tab panes
    document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.remove("active");
    });
    
    const targetPane = document.getElementById(`tab-${tabId}`);
    if (targetPane) {
        targetPane.classList.add("active");
        
        // Auto focus input if terminal tab is selected
        if (tabId === "terminal") {
            setTimeout(() => {
                document.getElementById("terminal-input").focus();
            }, 100);
        }
    }
}

// 2. Command Explorer Panel
function initCommandExplorer() {
    renderCommands("all");

    // Add filter buttons logic
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filterValue = btn.getAttribute("data-filter");
            renderCommands(filterValue);
        });
    });
}

function renderCommands(filter, searchQuery = "") {
    const container = document.getElementById("commands-list");
    if (!container) return;
    container.innerHTML = "";

    const query = searchQuery.toLowerCase().trim();

    const filtered = COMMANDS_DATABASE.filter(cmd => {
        const matchesCategory = (filter === "all" || cmd.category === filter);
        const matchesSearch = (cmd.name.toLowerCase().includes(query) || cmd.desc.toLowerCase().includes(query));
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <p>Tidak ada command yang cocok dengan pencarian Anda.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(cmd => {
        const card = document.createElement("div");
        card.className = "cmd-card";
        card.innerHTML = `
            <div class="cmd-header">
                <span class="cmd-name">${cmd.name}</span>
                <span class="cmd-badge">${cmd.category}</span>
            </div>
            <p class="cmd-desc">${cmd.desc}</p>
            <div class="cmd-footer">
                <span class="copy-text">Click to Copy</span>
            </div>
        `;

        card.addEventListener("click", () => {
            copyToClipboard(cmd.name);
            showToast(`Copied: ${cmd.name}`);
        });

        container.appendChild(card);
    });
}

// 3. Settings Configurator Panel
function initSettingsConfigurator() {
    const inputs = [
        "cfg-allowNonWorkspaceAccess",
        "cfg-enableTerminalSandbox",
        "cfg-runningLightSpeed",
        "cfg-toolPermission",
        "cfg-colorScheme",
        "cfg-showTips"
    ];

    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener("change", updateConfigOutput);
        }
    });

    // Copy config button
    const btnCopy = document.getElementById("btn-copy-config");
    if (btnCopy) {
        btnCopy.addEventListener("click", () => {
            const configText = document.getElementById("config-json-output").innerText;
            copyToClipboard(configText);
            showToast("Configuration copied to clipboard!");
        });
    }

    // Run first generation
    updateConfigOutput();
}

function updateConfigOutput() {
    const allowNonWorkspace = document.getElementById("cfg-allowNonWorkspaceAccess").checked;
    const enableSandbox = document.getElementById("cfg-enableTerminalSandbox").checked;
    const lightSpeed = document.getElementById("cfg-runningLightSpeed").value;
    const toolPerm = document.getElementById("cfg-toolPermission").value;
    const colorScheme = document.getElementById("cfg-colorScheme").value;
    const showTips = document.getElementById("cfg-showTips").checked;

    const settingsObj = {
        allowNonWorkspaceAccess: allowNonWorkspace,
        altScreenMode: "default",
        artifactReviewPolicy: "asks-for-review",
        colorScheme: colorScheme,
        editor: "auto",
        enableTelemetry: true,
        enableTerminalSandbox: enableSandbox,
        gcp: null,
        historySize: 2000,
        model: "gemini-3.5-flash",
        notifications: false,
        permissions: null,
        runningLightSpeed: lightSpeed,
        showFeedbackSurvey: true,
        showTips: showTips,
        statusLine: null,
        title: null,
        toolPermission: toolPerm,
        trustedWorkspaces: [],
        useG1Credits: false,
        verbosity: "high"
    };

    const outputElement = document.getElementById("config-json-output");
    if (outputElement) {
        outputElement.textContent = JSON.stringify(settingsObj, null, 4);
    }
}

// 4. Interactive Terminal Simulator Panel
function initTerminalSimulator() {
    const input = document.getElementById("terminal-input");
    const output = document.getElementById("terminal-output");
    const btnClear = document.getElementById("btn-clear-term");
    const btnToggleFast = document.getElementById("btn-toggle-fast");

    if (!input || !output) return;

    // Handle Input keypress
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const val = input.value.trim();
            if (val) {
                executeTerminalCmd(val);
                input.value = "";
            }
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (terminalHistory.length > 0) {
                if (historyIndex === -1) {
                    historyIndex = terminalHistory.length - 1;
                } else if (historyIndex > 0) {
                    historyIndex--;
                }
                input.value = terminalHistory[historyIndex];
            }
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (terminalHistory.length > 0 && historyIndex !== -1) {
                if (historyIndex < terminalHistory.length - 1) {
                    historyIndex++;
                    input.value = terminalHistory[historyIndex];
                } else {
                    historyIndex = -1;
                    input.value = "";
                }
            }
        }
    });

    // Clear Button
    if (btnClear) {
        btnClear.addEventListener("click", () => {
            output.innerHTML = `
                <div class="terminal-line system-line">Terminal screen cleared.</div>
                <div class="terminal-line">&nbsp;</div>
            `;
        });
    }

    // Toggle Fast Mode Button
    if (btnToggleFast) {
        btnToggleFast.addEventListener("click", () => {
            isFastMode = !isFastMode;
            btnToggleFast.innerText = `Fast Mode: ${isFastMode ? "ON" : "OFF"}`;
            btnToggleFast.style.borderColor = isFastMode ? "var(--color-cyan)" : "rgba(255, 255, 255, 0.1)";
            btnToggleFast.style.color = isFastMode ? "var(--color-cyan)" : "var(--text-secondary)";
            
            appendTerminalLine(`Fast mode set to ${isFastMode ? "ON" : "OFF"}.`, "system-line");
        });
    }

    // Setup Quick Command Pills
    const pills = document.querySelectorAll(".key-pill");
    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            const cmd = pill.getAttribute("data-cmd");
            if (cmd === "/btw ...") {
                input.value = "/btw Kapan update berikutnya?";
                input.focus();
            } else {
                executeTerminalCmd(cmd);
            }
        });
    });
}

function appendTerminalLine(text, className = "") {
    const output = document.getElementById("terminal-output");
    if (!output) return;

    const line = document.createElement("div");
    line.className = `terminal-line ${className}`;
    line.innerHTML = text;
    output.appendChild(line);
    
    // Auto Scroll to bottom
    output.scrollTop = output.scrollHeight;
}

// Simulate agent typing effect
function typeTerminalLines(lines, className = "", delay = 25) {
    if (isFastMode) {
        lines.forEach(l => appendTerminalLine(l, className));
        return;
    }

    // Disable input while typing
    const input = document.getElementById("terminal-input");
    if (input) input.disabled = true;

    let lineIndex = 0;

    function printNextLine() {
        if (lineIndex < lines.length) {
            appendTerminalLine(lines[lineIndex], className);
            lineIndex++;
            setTimeout(printNextLine, delay + Math.random() * 20);
        } else {
            if (input) {
                input.disabled = false;
                input.focus();
            }
        }
    }

    printNextLine();
}

function executeTerminalCmd(cmdString) {
    // Add to history
    terminalHistory.push(cmdString);
    historyIndex = -1;

    // Print command line
    appendTerminalLine(`<span class="prompt-symbol">agy &gt;</span> <span class="user-line">${escapeHTML(cmdString)}</span>`);

    const trimmed = cmdString.toLowerCase().trim();
    const parts = trimmed.split(" ");
    const cmd = parts[0];

    // Response selector
    switch (cmd) {
        case "/help":
            const helpLines = [
                "Bantuan Sesi Antigravity TUI - Perintah yang Didukung:",
                "--------------------------------------------------",
                "  <span class='text-accent'>/help</span>        Menampilkan menu bantuan ini",
                "  <span class='text-accent'>/skills</span>      Daftar kemampuan active agent saat ini",
                "  <span class='text-accent'>/context</span>     Melihat daftar file & symbol dalam context",
                "  <span class='text-accent'>/mcp</span>         Daftar server MCP & tools yang terekspos",
                "  <span class='text-accent'>/usage</span>       Statistik kuota token & biaya API sesi ini",
                "  <span class='text-accent'>/diff</span>        Melihat perubahan yang dibuat oleh agent",
                "  <span class='text-accent'>/btw &lt;tanya&gt;</span> Tanya cepat tanpa context penuh",
                "  <span class='text-accent'>/fast</span>        Nyalakan/matikan Fast Mode visualisasi",
                "  <span class='text-accent'>/clear</span>       Hapus semua isi layar terminal",
                "  <span class='text-accent'>/exit</span>        Keluar dari CLI"
            ];
            typeTerminalLines(helpLines, "");
            break;

        case "/clear":
        case "/new":
            document.getElementById("terminal-output").innerHTML = "";
            appendTerminalLine("Terminal cleared.", "system-line");
            break;

        case "/skills":
            const skillLines = [
                "Sistem menemukan <span class='text-green'>1 Skill Terdaftar</span> secara default:",
                "",
                "📁 <span class='text-accent'>antigravity-guide</span> (~/.gemini/antigravity-cli/builtin/skills/antigravity_guide)",
                "   <span class='text-yellow'>Deskripsi:</span> Menyediakan dokumentasi referensi lengkap untuk platform Google Antigravity,",
                "              termasuk CLI (`agy`), Antigravity 2.0, IDE, SDK Python, command, dan settings.json.",
                "   <span class='text-yellow'>Instruksi:</span> Terintegrasi otomatis. Jalankan untuk memicu pemahaman platform."
            ];
            typeTerminalLines(skillLines, "");
            break;

        case "/context":
            const contextLines = [
                "Daftar file dalam active context (Workspace: <span class='text-green'>/download/antigravity-cli</span>):",
                "--------------------------------------------------------------------------------",
                "📄 <span class='text-accent'>index.html</span>      (17,842 bytes) - Terbuka di editor (Active Cursor)",
                "📄 <span class='text-accent'>style.css</span>       (12,408 bytes) - Terbuka di editor",
                "📄 <span class='text-accent'>app.js</span>          (9,102 bytes)  - Terbuka di editor",
                "",
                "Jumlah: 3 Files teranalisis. 0 Lints error ditemukan."
            ];
            typeTerminalLines(contextLines, "");
            break;

        case "/mcp":
            const mcpLines = [
                "Model Context Protocol (MCP) Server Aktif:",
                "--------------------------------------------------------------------------------",
                "⚡ <span class='text-accent'>mcp-server-filesystem</span> (Local Path Server)",
                "   Tools: read_file, write_to_file, list_dir, grep_search, replace_file_content",
                "⚡ <span class='text-accent'>mcp-server-websearch</span> (Google Search Integration)",
                "   Tools: search_web, read_url_content",
                "⚡ <span class='text-accent'>mcp-server-imagegen</span> (Creative Assistant)",
                "   Tools: generate_image"
            ];
            typeTerminalLines(mcpLines, "");
            break;

        case "/usage":
        case "/quota":
            const usageLines = [
                "Statistik Penggunaan Token Google One AI Premium (Gemini 3.5 Flash):",
                "--------------------------------------------------------------------------------",
                "📥 Input Tokens:  <span class='text-accent'>42,504 tokens</span>",
                "📤 Output Tokens: <span class='text-accent'>12,983 tokens</span>",
                "🧮 Total Biaya:  <span class='text-green'>$0.0125 (Gratis dalam Kuota Google One)</span>",
                "🎟️ Sisa Kuota:    <span class='text-yellow'>98.2% Kuota Harian Tersedia</span>"
            ];
            typeTerminalLines(usageLines, "");
            break;

        case "/diff":
            const diffLines = [
                "Showing local modifications in <span class='text-accent'>index.html</span>:",
                "<span class='text-muted'>===================================================================</span>",
                "<span class='error-line'>- &lt;title&gt;Draft Application&lt;/title&gt;</span>",
                "<span class='text-green'>+ &lt;title&gt;Antigravity CLI - Serba Serbi &amp; Tips Trik&lt;/title&gt;</span>",
                "<span class='text-green'>+ &lt;link rel=&quot;stylesheet&quot; href=&quot;style.css&quot;&gt;</span>",
                " unchanged_line_of_head_element()",
                "<span class='text-muted'>===================================================================</span>"
            ];
            typeTerminalLines(diffLines, "");
            break;

        case "/exit":
        case "/quit":
            typeTerminalLines(["Sesi interaktif diakhiri. Sampai jumpa kembali!", "Ketik '/new' atau tekan tombol reset untuk membuka kembali simulator."], "system-line");
            break;

        case "/fast":
            isFastMode = !isFastMode;
            const toggleBtn = document.getElementById("btn-toggle-fast");
            if (toggleBtn) {
                toggleBtn.innerText = `Fast Mode: ${isFastMode ? "ON" : "OFF"}`;
                toggleBtn.style.borderColor = isFastMode ? "var(--color-cyan)" : "rgba(255, 255, 255, 0.1)";
                toggleBtn.style.color = isFastMode ? "var(--color-cyan)" : "var(--text-secondary)";
            }
            appendTerminalLine(`Fast mode set to ${isFastMode ? "ON" : "OFF"}.`, "system-line");
            break;

        default:
            if (cmd.startsWith("/btw")) {
                const question = cmdString.substring(4).trim();
                if (!question) {
                    typeTerminalLines(["<span class='error-line'>Error:</span> Command /btw memerlukan argumen pertanyaan. Contoh: <code>/btw Kapan rilis v2?</code>"], "");
                } else {
                    typeTerminalLines([
                        `<span class='text-purple'>💡 Quick Answer (BTW Mode) untuk: &quot;${escapeHTML(question)}&quot;</span>`,
                        "Antigravity CLI v2 dirancang untuk eksekusi agent yang dinamis secara langsung di terminal.",
                        "Tips Tambahan: Gunakan slash command <span class='text-accent'>/goal</span> jika Anda ingin agent berjalan ekstra detail semalaman tanpa intervensi!"
                    ], "");
                }
            } else {
                typeTerminalLines([
                    `<span class='error-line'>Error: Command &quot;${escapeHTML(cmd)}&quot; tidak dikenal.</span>`,
                    "Ketik <span class='text-accent'>/help</span> untuk melihat daftar command yang valid."
                ], "");
            }
            break;
    }
}

// 5. Global Search Bar
function initGlobalSearch() {
    const searchInput = document.getElementById("global-search");
    if (!searchInput) return;

    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query) {
            // Auto switch to Commands tab if user starts typing in header search,
            // to make filtering visible immediately! Excellent UX!
            if (activeTab !== "commands" && activeTab !== "config") {
                switchTab("commands");
            }
            
            if (activeTab === "commands") {
                const activeFilter = document.querySelector(".filter-btn.active").getAttribute("data-filter");
                renderCommands(activeFilter, query);
            } else if (activeTab === "config") {
                filterConfigOptions(query);
            }
        } else {
            if (activeTab === "commands") {
                const activeFilter = document.querySelector(".filter-btn.active").getAttribute("data-filter");
                renderCommands(activeFilter);
            } else if (activeTab === "config") {
                showAllConfigOptions();
            }
        }
    });
}

function filterConfigOptions(query) {
    const groups = document.querySelectorAll(".config-form .form-group");
    groups.forEach(g => {
        const label = g.querySelector(".form-label span").innerText.toLowerCase();
        const desc = g.querySelector(".form-desc").innerText.toLowerCase();
        if (label.includes(query) || desc.includes(query)) {
            g.style.display = "flex";
        } else {
            g.style.display = "none";
        }
    });
}

function showAllConfigOptions() {
    const groups = document.querySelectorAll(".config-form .form-group");
    groups.forEach(g => {
        g.style.display = "flex";
    });
}

// Helper Utilities
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand("copy");
        } catch (err) {
            console.error("Failed to copy", err);
        }
        document.body.removeChild(textarea);
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
